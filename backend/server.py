from fastapi import FastAPI, APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from datetime import timedelta
from dotenv import load_dotenv
import os
import logging
from pathlib import Path
from typing import List, Optional
import uuid

# Import local modules
from database import get_db, init_db
from models import User, BlogPost, Category, Tag, Comment, Like
from schemas import (
    UserCreate, User as UserSchema, Token,
    BlogPostCreate, BlogPostUpdate, BlogPost as BlogPostSchema, BlogPostList,
    CategoryCreate, Category as CategorySchema,
    TagCreate, Tag as TagSchema,
    CommentCreate, Comment as CommentSchema,
    LikeCreate
)
from auth import (
    authenticate_user, create_access_token, get_current_user,
    get_current_active_user, get_current_admin_user,
    get_password_hash, ACCESS_TOKEN_EXPIRE_MINUTES
)

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Create the main app
app = FastAPI(title="Blog API", description="A modern blog API with PostgreSQL")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Root endpoint
@api_router.get("/")
async def root():
    return {"message": "Blog API is running!", "version": "1.0.0"}

# Authentication endpoints
@api_router.post("/auth/register", response_model=UserSchema)
async def register(user: UserCreate, db: AsyncSession = Depends(get_db)):
    # Check if user exists
    existing_user = await db.execute(
        select(User).where((User.username == user.username) | (User.email == user.email))
    )
    if existing_user.scalar_one_or_none():
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Username or email already registered"
        )
    
    # Create new user
    hashed_password = get_password_hash(user.password)
    db_user = User(
        id=str(uuid.uuid4()),
        username=user.username,
        email=user.email,
        hashed_password=hashed_password,
        full_name=user.full_name,
        bio=user.bio,
        github=user.github,
        avatar=user.avatar,
        is_admin=False  # First user can be made admin manually
    )
    
    db.add(db_user)
    await db.commit()
    await db.refresh(db_user)
    return db_user

@api_router.post("/auth/login", response_model=Token)
async def login(form_data: OAuth2PasswordRequestForm = Depends(), db: AsyncSession = Depends(get_db)):
    user = await authenticate_user(db, form_data.username, form_data.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@api_router.get("/auth/me", response_model=UserSchema)
async def get_current_user_info(current_user: User = Depends(get_current_active_user)):
    return current_user

# Category endpoints
@api_router.get("/categories", response_model=List[CategorySchema])
async def get_categories(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Category))
    categories = result.scalars().all()
    return categories

@api_router.post("/categories", response_model=CategorySchema)
async def create_category(
    category: CategoryCreate, 
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    db_category = Category(
        id=str(uuid.uuid4()),
        name=category.name,
        slug=category.slug,
        description=category.description
    )
    db.add(db_category)
    await db.commit()
    await db.refresh(db_category)
    return db_category

# Tag endpoints
@api_router.get("/tags", response_model=List[TagSchema])
async def get_tags(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Tag))
    tags = result.scalars().all()
    return tags

@api_router.post("/tags", response_model=TagSchema)
async def create_tag(
    tag: TagCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    db_tag = Tag(
        id=str(uuid.uuid4()),
        name=tag.name,
        slug=tag.slug
    )
    db.add(db_tag)
    await db.commit()
    await db.refresh(db_tag)
    return db_tag

# Blog post endpoints
@api_router.get("/posts")
async def get_blog_posts(
    skip: int = 0,
    limit: int = 100,
    category_id: Optional[str] = None,
    search: Optional[str] = None,
    published_only: bool = True,
    db: AsyncSession = Depends(get_db)
):
    # Simple query without complex relationships for now
    query = select(BlogPost)
    
    if published_only:
        query = query.where(BlogPost.is_published == True)
    
    if category_id:
        query = query.where(BlogPost.category_id == category_id)
    
    if search:
        search_term = f"%{search}%"
        query = query.where(
            (BlogPost.title.ilike(search_term)) |
            (BlogPost.excerpt.ilike(search_term)) |
            (BlogPost.content.ilike(search_term))
        )
    
    query = query.order_by(BlogPost.created_at.desc()).offset(skip).limit(limit)
    
    result = await db.execute(query)
    posts = result.scalars().all()
    
    # Return simplified data structure
    return [
        {
            "id": post.id,
            "title": post.title,
            "slug": post.slug,
            "excerpt": post.excerpt,
            "category_id": post.category_id,
            "view_count": post.view_count,
            "like_count": post.like_count,
            "comment_count": post.comment_count,
            "reading_time": post.reading_time,
            "created_at": post.created_at,
            "published_at": post.published_at
        } for post in posts
    ]

@api_router.get("/posts/{post_slug}", response_model=BlogPostSchema)
async def get_blog_post(post_slug: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(BlogPost).where(BlogPost.slug == post_slug)
    )
    post = result.scalar_one_or_none()
    
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    # Increment view count
    post.view_count += 1
    await db.commit()
    
    return post

@api_router.post("/posts", response_model=BlogPostSchema)
async def create_blog_post(
    post: BlogPostCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    db_post = BlogPost(
        id=str(uuid.uuid4()),
        title=post.title,
        slug=post.slug,
        excerpt=post.excerpt,
        content=post.content,
        author_id=current_user.id,
        category_id=post.category_id,
        is_published=post.is_published,
        reading_time=post.reading_time
    )
    
    db.add(db_post)
    await db.commit()
    await db.refresh(db_post)
    return db_post

@api_router.put("/posts/{post_id}", response_model=BlogPostSchema)
async def update_blog_post(
    post_id: str,
    post_update: BlogPostUpdate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    result = await db.execute(select(BlogPost).where(BlogPost.id == post_id))
    db_post = result.scalar_one_or_none()
    
    if not db_post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    # Update fields
    for field, value in post_update.dict(exclude_unset=True).items():
        if field != "tag_ids":  # Handle tags separately
            setattr(db_post, field, value)
    
    await db.commit()
    await db.refresh(db_post)
    return db_post

@api_router.delete("/posts/{post_id}")
async def delete_blog_post(
    post_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_admin_user)
):
    result = await db.execute(select(BlogPost).where(BlogPost.id == post_id))
    db_post = result.scalar_one_or_none()
    
    if not db_post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    await db.delete(db_post)
    await db.commit()
    return {"message": "Post deleted successfully"}

# Comment endpoints
@api_router.get("/posts/{post_id}/comments", response_model=List[CommentSchema])
async def get_post_comments(post_id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(
        select(Comment).where(Comment.blog_post_id == post_id)
        .where(Comment.is_approved == True)
        .order_by(Comment.created_at.desc())
    )
    comments = result.scalars().all()
    return comments

@api_router.post("/posts/{post_id}/comments", response_model=CommentSchema)
async def create_comment(
    post_id: str,
    comment: CommentCreate,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    # Check if post exists
    result = await db.execute(select(BlogPost).where(BlogPost.id == post_id))
    post = result.scalar_one_or_none()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    db_comment = Comment(
        id=str(uuid.uuid4()),
        content=comment.content,
        author_id=current_user.id,
        blog_post_id=post_id,
        parent_id=comment.parent_id
    )
    
    db.add(db_comment)
    
    # Update comment count
    post.comment_count += 1
    
    await db.commit()
    await db.refresh(db_comment)
    return db_comment

# Like endpoints
@api_router.post("/posts/{post_id}/like")
async def toggle_like(
    post_id: str,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    # Check if post exists
    post_result = await db.execute(select(BlogPost).where(BlogPost.id == post_id))
    post = post_result.scalar_one_or_none()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")
    
    # Check if already liked
    like_result = await db.execute(
        select(Like).where(
            (Like.user_id == current_user.id) & 
            (Like.blog_post_id == post_id)
        )
    )
    existing_like = like_result.scalar_one_or_none()
    
    if existing_like:
        # Unlike
        await db.delete(existing_like)
        post.like_count -= 1
        liked = False
    else:
        # Like
        new_like = Like(
            id=str(uuid.uuid4()),
            user_id=current_user.id,
            blog_post_id=post_id
        )
        db.add(new_like)
        post.like_count += 1
        liked = True
    
    await db.commit()
    return {"liked": liked, "like_count": post.like_count}

# Statistics endpoint
@api_router.get("/stats")
async def get_stats(db: AsyncSession = Depends(get_db)):
    # Get various statistics
    posts_count = await db.execute(select(func.count(BlogPost.id)))
    categories_count = await db.execute(select(func.count(Category.id)))
    total_views = await db.execute(select(func.sum(BlogPost.view_count)))
    
    return {
        "posts_count": posts_count.scalar() or 0,
        "categories_count": categories_count.scalar() or 0,
        "total_views": total_views.scalar() or 0
    }

# Include the router in the main app
app.include_router(api_router)

# Startup event
@app.on_event("startup")
async def startup_event():
    await init_db()
    logger.info("Database initialized successfully")

# Add a health check endpoint
@app.get("/health")
async def health_check():
    return {"status": "healthy", "message": "Blog API is running"}