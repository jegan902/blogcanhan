from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime

# User schemas
class UserBase(BaseModel):
    username: str
    email: EmailStr
    full_name: Optional[str] = None
    bio: Optional[str] = None
    github: Optional[str] = None
    avatar: Optional[str] = None

class UserCreate(UserBase):
    password: str

class UserUpdate(BaseModel):
    username: Optional[str] = None
    email: Optional[EmailStr] = None
    full_name: Optional[str] = None
    bio: Optional[str] = None
    github: Optional[str] = None
    avatar: Optional[str] = None

class UserInDB(UserBase):
    id: str
    is_active: bool
    is_admin: bool
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

class User(UserInDB):
    pass

# Token schemas
class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None

# Category schemas
class CategoryBase(BaseModel):
    name: str
    slug: str
    description: Optional[str] = None

class CategoryCreate(CategoryBase):
    pass

class CategoryUpdate(BaseModel):
    name: Optional[str] = None
    slug: Optional[str] = None
    description: Optional[str] = None

class Category(CategoryBase):
    id: str
    created_at: datetime
    
    class Config:
        from_attributes = True

# Tag schemas
class TagBase(BaseModel):
    name: str
    slug: str

class TagCreate(TagBase):
    pass

class Tag(TagBase):
    id: str
    created_at: datetime
    
    class Config:
        from_attributes = True

# Comment schemas
class CommentBase(BaseModel):
    content: str
    parent_id: Optional[str] = None

class CommentCreate(CommentBase):
    pass

class CommentUpdate(BaseModel):
    content: Optional[str] = None

class Comment(CommentBase):
    id: str
    author_id: str
    blog_post_id: str
    is_approved: bool
    created_at: datetime
    updated_at: datetime
    author: User
    replies: Optional[List['Comment']] = []
    
    class Config:
        from_attributes = True

# BlogPost schemas
class BlogPostBase(BaseModel):
    title: str
    slug: str
    excerpt: str
    content: str
    category_id: str
    is_published: bool = False
    reading_time: int

class BlogPostCreate(BlogPostBase):
    tag_ids: Optional[List[str]] = []

class BlogPostUpdate(BaseModel):
    title: Optional[str] = None
    slug: Optional[str] = None
    excerpt: Optional[str] = None
    content: Optional[str] = None
    category_id: Optional[str] = None
    is_published: Optional[bool] = None
    reading_time: Optional[int] = None
    tag_ids: Optional[List[str]] = []

class BlogPost(BlogPostBase):
    id: str
    author_id: str
    view_count: int
    like_count: int
    comment_count: int
    created_at: datetime
    updated_at: datetime
    published_at: Optional[datetime] = None
    author: User
    category: Category
    tags: List[Tag] = []
    
    class Config:
        from_attributes = True

class BlogPostList(BaseModel):
    id: str
    title: str
    slug: str
    excerpt: str
    author: User
    category: Category
    tags: List[Tag] = []
    view_count: int
    like_count: int
    comment_count: int
    reading_time: int
    created_at: datetime
    published_at: Optional[datetime] = None
    
    class Config:
        from_attributes = True

# Like schema
class LikeCreate(BaseModel):
    blog_post_id: str

class Like(BaseModel):
    id: str
    user_id: str
    blog_post_id: str
    created_at: datetime
    
    class Config:
        from_attributes = True

# Update Comment to avoid circular import
Comment.model_rebuild()