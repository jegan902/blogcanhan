import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const BlogContext = createContext();

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

export const useBlog = () => {
  const context = useContext(BlogContext);
  if (!context) {
    throw new Error('useBlog must be used within a BlogProvider');
  }
  return context;
};

export const BlogProvider = ({ children }) => {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Mock profile data - in real app this would come from API
  const profileData = {
    name: "Nguyễn Ngọc Hưng",
    title: "Sinh viên lập trình mạng",
    description: "Tôi là sinh viên đam mê lập trình với kinh nghiệm cơ bản về Java và JavaScript. Trang blog này là nơi tôi chia sẻ những kiến thức đã học được về lập trình mạng và phát triển ứng dụng.",
    skills: ["Java", "JavaScript", "Network Programming", "Web Development", "REST API"],
    social: {
      github: "Jegan902",
      email: "h.com.vha@gmail.com"
    },
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face"
  };

  // Fetch posts from API
  const fetchPosts = async (options = {}) => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      
      if (options.category && options.category !== 'all') {
        params.append('category_id', options.category);
      }
      if (options.search) {
        params.append('search', options.search);
      }
      if (options.limit) {
        params.append('limit', options.limit);
      }

      const response = await axios.get(`${API}/posts?${params}`);
      setPosts(response.data);
      setError(null);
    } catch (err) {
      console.error('Error fetching posts:', err);
      setError('Failed to fetch posts');
    } finally {
      setLoading(false);
    }
  };

  // Fetch categories from API
  const fetchCategories = async () => {
    try {
      const response = await axios.get(`${API}/categories`);
      // Add "all" category at the beginning
      const allCategories = [
        { id: 'all', name: 'Tất cả', count: posts.length },
        ...response.data.map(cat => ({ ...cat, count: 0 })) // Count will be calculated
      ];
      setCategories(allCategories);
    } catch (err) {
      console.error('Error fetching categories:', err);
      // Fallback to basic categories
      setCategories([
        { id: 'all', name: 'Tất cả', count: posts.length },
        { id: 'java', name: 'Java', count: 0 },
        { id: 'javascript', name: 'JavaScript', count: 0 }
      ]);
    }
  };

  // Get post by slug
  const getPostBySlug = async (slug) => {
    try {
      const response = await axios.get(`${API}/posts/${slug}`);
      return response.data;
    } catch (err) {
      console.error('Error fetching post:', err);
      return null;
    }
  };

  // Search posts
  const searchPosts = async (query) => {
    return fetchPosts({ search: query });
  };

  // Get posts by category
  const getPostsByCategory = async (categoryId) => {
    return fetchPosts({ category: categoryId });
  };

  useEffect(() => {
    fetchPosts();
    fetchCategories();
  }, []);

  // Update categories count when posts change
  useEffect(() => {
    if (posts.length > 0 && categories.length > 0) {
      const updatedCategories = categories.map(cat => {
        if (cat.id === 'all') {
          return { ...cat, count: posts.length };
        }
        // Count posts for each category
        const count = posts.filter(post => post.category_id === cat.id).length;
        return { ...cat, count };
      });
      setCategories(updatedCategories);
    }
  }, [posts]);

  const value = {
    posts,
    categories,
    loading,
    error,
    profileData,
    fetchPosts,
    getPostBySlug,
    searchPosts,
    getPostsByCategory
  };

  return (
    <BlogContext.Provider value={value}>
      {children}
    </BlogContext.Provider>
  );
};