import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, Tag, User } from 'lucide-react';
import { useBlog } from '../context/BlogContext';

export const BlogPost = () => {
  const { slug } = useParams();
  const { getPostBySlug, profileData } = useBlog();
  const [post, setPost] = React.useState(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    const fetchPost = async () => {
      try {
        const postData = await getPostBySlug(slug);
        setPost(postData);
      } catch (error) {
        console.error('Error fetching post:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [slug, getPostBySlug]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1a1c1b] flex items-center justify-center">
        <div className="text-[#d9fb06] text-xl">Đang tải...</div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-[#1a1c1b] flex items-center justify-center">
        <div className="text-center" data-testid="post-not-found">
          <h1 className="text-4xl font-bold text-[#d9fb06] mb-4">404</h1>
          <p className="text-[#888680] mb-8">Bài viết không tìm thấy</p>
          <Link
            to="/blog"
            className="inline-flex items-center bg-[#d9fb06] text-[#1a1c1b] px-6 py-3 rounded-lg font-semibold hover:bg-[#b8d305] transition-colors"
            data-testid="back-to-blog-btn"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Quay lại Blog
          </Link>
        </div>
      </div>
    );
  }

  const formatContent = (content) => {
    // Simple markdown-like formatting
    return content
      .split('\n')
      .map((line, index) => {
        // Headers
        if (line.startsWith('# ')) {
          return (
            <h1 key={index} className="text-3xl lg:text-4xl font-bold text-[#d9fb06] mb-6 mt-8">
              {line.substring(2)}
            </h1>
          );
        }
        if (line.startsWith('## ')) {
          return (
            <h2 key={index} className="text-2xl lg:text-3xl font-semibold text-[#d9fb06] mb-4 mt-6">
              {line.substring(3)}
            </h2>
          );
        }
        if (line.startsWith('### ')) {
          return (
            <h3 key={index} className="text-xl lg:text-2xl font-semibold text-white mb-3 mt-4">
              {line.substring(4)}
            </h3>
          );
        }

        // Code blocks
        if (line.startsWith('```')) {
          return null; // Handle code blocks separately
        }

        // Regular paragraphs
        if (line.trim() && !line.startsWith('```')) {
          return (
            <p key={index} className="text-[#888680] leading-relaxed mb-4">
              {line}
            </p>
          );
        }

        return <br key={index} />;
      });
  };

  const renderCodeBlocks = (content) => {
    const parts = content.split('```');
    return parts.map((part, index) => {
      if (index % 2 === 1) {
        // This is a code block
        const lines = part.split('\n');
        const language = lines[0] || '';
        const code = lines.slice(1).join('\n');
        
        return (
          <div key={index} className="my-6">
            {language && (
              <div className="bg-[#3f4816] text-[#d9fb06] px-3 py-1 text-sm font-medium rounded-t-lg">
                {language}
              </div>
            )}
            <pre className="bg-[#1a1c1b] p-4 rounded-b-lg overflow-x-auto border border-[#3f4816]">
              <code className="text-[#d9fb06] text-sm">{code}</code>
            </pre>
          </div>
        );
      } else {
        // Regular content
        return <div key={index}>{formatContent(part)}</div>;
      }
    });
  };

  return (
    <div className="min-h-screen bg-[#1a1c1b]">
      <div className="container mx-auto px-5 lg:px-10 py-12">
        {/* Back Link */}
        <Link
          to="/blog"
          className="inline-flex items-center text-[#888680] hover:text-[#d9fb06] mb-8 transition-colors"
          data-testid="back-to-blog-link"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Quay lại Blog
        </Link>

        <article className="max-w-4xl mx-auto">
          {/* Post Header */}
          <header className="mb-12">
            <div className="flex items-center space-x-2 mb-4">
              <span className="px-3 py-1 bg-[#3f4816] text-[#d9fb06] text-sm font-medium rounded-full">
                {post.category_id === 'fe054138-aaf7-491c-9b55-600a5f8afabb' ? 'JavaScript' : 'Java'}
              </span>
            </div>
            
            <h1 className="text-4xl lg:text-5xl font-bold text-[#d9fb06] mb-6 leading-tight" data-testid="post-title">
              {post.title}
            </h1>

            <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 space-y-3 sm:space-y-0 text-[#888680] mb-8">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4" />
                <span>{profileData.name}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>{new Date(post.published_at).toLocaleDateString('vi-VN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span>{post.reading_time} phút đọc</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {post.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 bg-[#302f2c] text-[#888680] text-sm rounded-full"
                  data-testid={`post-tag-${index}`}
                >
                  <Tag className="w-3 h-3 mr-1" />
                  {tag}
                </span>
              ))}
            </div>
          </header>

          {/* Post Content */}
          <div className="prose prose-invert max-w-none" data-testid="post-content">
            {renderCodeBlocks(post.content)}
          </div>

          {/* Post Footer */}
          <footer className="mt-16 pt-8 border-t border-[#3f4816]/30">
            <div className="flex items-center space-x-4">
              <img
                src={profileData.avatar}
                alt={profileData.name}
                className="w-16 h-16 rounded-full"
                data-testid="author-avatar-footer"
              />
              <div>
                <h4 className="text-lg font-semibold text-[#d9fb06]">
                  {profileData.name}
                </h4>
                <p className="text-[#888680]">{profileData.title}</p>
                <p className="text-sm text-[#888680] mt-1 max-w-md">
                  {profileData.description}
                </p>
              </div>
            </div>
          </footer>
        </article>

        {/* Related Posts or Navigation */}
        <div className="max-w-4xl mx-auto mt-16 pt-8 border-t border-[#3f4816]/30">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <Link
              to="/blog"
              className="btn-secondary bg-transparent border border-[#888680] text-[#888680] px-6 py-3 rounded-lg font-semibold hover:border-[#d9fb06] hover:text-[#d9fb06] transition-colors"
              data-testid="view-all-posts-footer-btn"
            >
              Xem tất cả bài viết
            </Link>
            <div className="flex items-center space-x-4">
              <a
                href={`https://github.com/${profileData.social.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#888680] hover:text-[#d9fb06] transition-colors"
                data-testid="github-link-footer"
              >
                GitHub
              </a>
              <a
                href={`mailto:${profileData.social.email}`}
                className="text-[#888680] hover:text-[#d9fb06] transition-colors"
                data-testid="email-link-footer"
              >
                Liên hệ
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};