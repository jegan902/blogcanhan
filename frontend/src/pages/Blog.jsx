import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, Clock, ArrowRight, Filter } from 'lucide-react';
import { useBlog } from '../context/BlogContext';

export const Blog = () => {
  const { posts, categories, loading, fetchPosts } = useBlog();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filteredPosts = useMemo(() => {
    if (!posts) return [];
    
    let filtered = posts;
    
    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(post => post.category_id === selectedCategory);
    }
    
    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(post => 
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query)
      );
    }
    
    return filtered.sort((a, b) => new Date(b.published_at) - new Date(a.published_at));
  }, [posts, selectedCategory, searchQuery]);

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#1a1c1b] flex items-center justify-center">
        <div className="text-[#d9fb06] text-xl">Đang tải...</div>
      </div>
    );
  }

  const clearFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen bg-[#1a1c1b]">
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-[#1a1c1b] to-[#302f2c]">
        <div className="container mx-auto px-5 lg:px-10 text-center">
          <h1 className="brand-display text-4xl lg:text-6xl font-bold text-[#d9fb06] mb-6">
            Blog
          </h1>
          <p className="text-lg lg:text-xl text-[#888680] max-w-2xl mx-auto leading-relaxed">
            Khám phá những bài viết về lập trình mạng, Java và JavaScript
          </p>
        </div>
      </section>

      <div className="container mx-auto px-5 lg:px-10 py-12">
        {/* Search and Filters */}
        <div className="space-y-6 mb-12">
          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#888680] w-5 h-5" />
            <input
              type="text"
              placeholder="Tìm kiếm bài viết..."
              value={searchQuery}
              onChange={handleSearchChange}
              className="w-full pl-10 pr-4 py-3 bg-[#302f2c] border border-[#3f4816] rounded-lg text-white placeholder-[#888680] focus:outline-none focus:border-[#d9fb06] transition-colors"
              data-testid="search-input"
            />
          </div>

          {/* Filter Toggle (Mobile) */}
          <div className="lg:hidden text-center">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="inline-flex items-center px-4 py-2 bg-[#3f4816] text-[#d9fb06] rounded-lg hover:bg-[#4a5419] transition-colors"
              data-testid="filter-toggle-btn"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </button>
          </div>

          {/* Categories (Desktop) */}
          <div className="hidden lg:flex justify-center space-x-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-[#d9fb06] text-[#1a1c1b]'
                    : 'bg-[#3f4816] text-[#d9fb06] hover:bg-[#4a5419]'
                }`}
                data-testid={`category-${category.id}`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>

          {/* Mobile Filters */}
          {showFilters && (
            <div className="lg:hidden grid grid-cols-2 gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => {
                    setSelectedCategory(category.id);
                    setShowFilters(false);
                  }}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-[#d9fb06] text-[#1a1c1b]'
                      : 'bg-[#3f4816] text-[#d9fb06] hover:bg-[#4a5419]'
                  }`}
                  data-testid={`mobile-category-${category.id}`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          )}

          {/* Active Filters */}
          {(selectedCategory !== 'all' || searchQuery) && (
            <div className="flex items-center justify-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                {selectedCategory !== 'all' && (
                  <span className="px-3 py-1 bg-[#3f4816] text-[#d9fb06] rounded-full">
                    {categories.find(c => c.id === selectedCategory)?.name}
                  </span>
                )}
                {searchQuery && (
                  <span className="px-3 py-1 bg-[#3f4816] text-[#d9fb06] rounded-full">
                    "{searchQuery}"
                  </span>
                )}
              </div>
              <button
                onClick={clearFilters}
                className="text-[#888680] hover:text-[#d9fb06] transition-colors underline"
                data-testid="clear-filters-btn"
              >
                Xóa bộ lọc
              </button>
            </div>
          )}
        </div>

        {/* Blog Posts */}
        <div className="space-y-8">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-20" data-testid="no-posts-message">
              <p className="text-[#888680] text-lg">
                Không tìm thấy bài viết nào phù hợp với tiêu chí tìm kiếm.
              </p>
            </div>
          ) : (
            <>
              <p className="text-[#888680] text-sm text-center">
                Hiển thị {filteredPosts.length} bài viết
              </p>
              
              <div className="grid lg:grid-cols-2 gap-8">
                {filteredPosts.map((post) => (
                  <article
                    key={post.id}
                    className="event-card bg-[#302f2c] rounded-lg p-6 hover:bg-[#3a3937] transition-all duration-300 group border border-[#3f4816]/30"
                    data-testid={`blog-post-${post.id}`}
                  >
                    {/* Post Meta */}
                    <div className="flex items-center justify-between text-sm text-[#888680] mb-4">
                      <div className="flex items-center space-x-4">
                        <span className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          {new Date(post.published_at).toLocaleDateString('vi-VN')}
                        </span>
                        <span className="flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {post.reading_time} phút
                        </span>
                      </div>
                      <span className="px-2 py-1 bg-[#3f4816] text-[#d9fb06] text-xs rounded-full">
                        {post.category_id === 'fe054138-aaf7-491c-9b55-600a5f8afabb' ? 'JavaScript' : 'Java'}
                      </span>
                    </div>

                    {/* Post Title */}
                    <h2 className="text-xl lg:text-2xl font-bold text-[#d9fb06] mb-3 group-hover:text-white transition-colors">
                      {post.title}
                    </h2>

                    {/* Post Excerpt */}
                    <p className="text-[#888680] mb-4 leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {post.tags.slice(0, 3).map((tag, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-[#1a1c1b] text-[#888680] text-xs rounded"
                          data-testid={`tag-${index}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Read More Link */}
                    <Link
                      to={`/blog/${post.slug}`}
                      className="inline-flex items-center text-[#d9fb06] hover:text-white font-medium transition-colors group"
                      data-testid={`read-more-${post.id}`}
                    >
                      Đọc bài viết
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                    </Link>
                  </article>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};