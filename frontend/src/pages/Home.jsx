import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Code, BookOpen, Users } from 'lucide-react';
import { useBlog } from '../context/BlogContext';

export const Home = () => {
  const { posts, profileData, loading } = useBlog();
  const recentPosts = posts.slice(0, 3);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1a1c1b] flex items-center justify-center">
        <div className="text-[#d9fb06] text-xl">Đang tải...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#1a1c1b]">
      {/* Hero Section */}
      <section className="hero-section relative overflow-hidden">
        <div className="container mx-auto px-5 lg:px-10 py-20 lg:py-32 max-w-4xl">
          <div className="text-center space-y-6">
            <h1 className="brand-display text-4xl lg:text-6xl font-bold text-[#d9fb06] leading-tight">
              Chào mừng đến với Blog
            </h1>
            <h2 className="heading-2 text-2xl lg:text-3xl text-white mb-8">
              Lập trình mạng
            </h2>
            <p className="body-large text-lg lg:text-xl text-[#888680] max-w-2xl mx-auto leading-relaxed">
              {profileData.description}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Link
                to="/blog"
                className="btn-primary bg-[#d9fb06] text-[#1a1c1b] px-8 py-3 rounded-lg font-semibold hover:bg-[#b8d305] transition-colors group flex items-center justify-center"
                data-testid="explore-blog-btn"
              >
                Khám phá Blog
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              <a
                href={`https://github.com/${profileData.social.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary bg-transparent border border-[#888680] text-[#888680] px-8 py-3 rounded-lg font-semibold hover:border-[#d9fb06] hover:text-[#d9fb06] transition-colors"
                data-testid="github-link-btn"
              >
                Xem GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 container mx-auto px-5 lg:px-10 max-w-4xl">
        <h3 className="heading-3 text-3xl font-bold text-[#d9fb06] mb-12 text-center">
          Về tôi
        </h3>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src={profileData.avatar}
              alt={profileData.name}
              className="w-full max-w-sm mx-auto rounded-lg"
              data-testid="author-avatar"
            />
          </div>
          <div>
            <h4 className="heading-4 text-2xl font-semibold text-[#d9fb06] mb-4">
              {profileData.name}
            </h4>
            <p className="body-medium text-lg text-[#888680] mb-6">
              {profileData.title}
            </p>
            <p className="body-small text-[#888680] mb-6 leading-relaxed">
              Tôi là một sinh viên đam mê công nghệ với kinh nghiệm cơ bản về Java và JavaScript. 
              Thông qua blog này, tôi muốn chia sẻ những kiến thức đã học được và cùng nhau phát triển 
              trong lĩnh vực lập trình mạng.
            </p>
            <div className="flex flex-wrap gap-2">
              {profileData.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-[#3f4816] text-[#d9fb06] text-sm font-medium rounded-full"
                  data-testid={`skill-${index}`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Recent Posts Section */}
      <section className="py-20 bg-[#302f2c]">
        <div className="container mx-auto px-5 lg:px-10">
          <div className="text-center mb-12">
            <h3 className="heading-3 text-3xl font-bold text-[#d9fb06] mb-4">
              Bài viết mới nhất
            </h3>
            <p className="body-medium text-[#888680]">
              Những chia sẻ gần đây về Java và JavaScript
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentPosts.map((post) => (
              <article 
                key={post.id}
                className="team-card bg-[#1a1c1b] rounded-lg overflow-hidden group hover:transform hover:scale-105 transition-all duration-300"
                data-testid={`recent-post-${post.id}`}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 bg-[#3f4816] text-[#d9fb06] text-xs font-medium rounded-full uppercase">
                      {post.category_id === 'fe054138-aaf7-491c-9b55-600a5f8afabb' ? 'JavaScript' : 'Java'}
                    </span>
                    <span className="text-[#888680] text-xs">
                      {post.reading_time} phút đọc
                    </span>
                  </div>
                  <h4 className="heading-5 text-xl font-semibold text-[#d9fb06] mb-3 group-hover:text-[#888680] transition-colors duration-300">
                    {post.title}
                  </h4>
                  <p className="body-small text-[#888680] mb-4 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-[#888680] text-xs">
                      {new Date(post.published_at).toLocaleDateString('vi-VN')}
                    </span>
                    <Link
                      to={`/blog/${post.slug}`}
                      className="text-[#d9fb06] hover:text-[#888680] transition-colors flex items-center"
                      data-testid={`read-post-${post.id}`}
                    >
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/blog"
              className="btn-secondary bg-transparent border border-[#d9fb06] text-[#d9fb06] px-8 py-3 rounded-lg font-semibold hover:bg-[#d9fb06] hover:text-[#1a1c1b] transition-colors"
              data-testid="view-all-posts-btn"
            >
              Xem tất cả bài viết
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 container mx-auto px-5 lg:px-10">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-8" data-testid="stat-posts">
            <Code className="w-12 h-12 text-[#d9fb06] mx-auto mb-4" />
            <h4 className="heading-4 text-2xl font-bold text-[#d9fb06] mb-2">
              {posts.length}+
            </h4>
            <p className="body-small text-[#888680]">Bài viết lập trình</p>
          </div>
          <div className="text-center p-8" data-testid="stat-languages">
            <BookOpen className="w-12 h-12 text-[#d9fb06] mx-auto mb-4" />
            <h4 className="heading-4 text-2xl font-bold text-[#d9fb06] mb-2">2</h4>
            <p className="body-small text-[#888680]">Ngôn ngữ lập trình</p>
          </div>
          <div className="text-center p-8" data-testid="stat-community">
            <Users className="w-12 h-12 text-[#d9fb06] mx-auto mb-4" />
            <h4 className="heading-4 text-2xl font-bold text-[#d9fb06] mb-2">
              Cộng đồng
            </h4>
            <p className="body-small text-[#888680]">Chia sẻ kiến thức</p>
          </div>
        </div>
      </section>
    </div>
  );
};