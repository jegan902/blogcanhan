import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Mail, Github } from 'lucide-react';
import { profileData } from '../data/mock';

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const getInitials = (name) => {
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase();
  };

  return (
    <header className="sticky top-0 z-50 bg-[#1a1c1b]/95 backdrop-blur-md border-b border-[#3f4816]/30">
      <div className="container mx-auto px-5 lg:px-10">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-[#d9fb06] to-[#b8d305] rounded-lg flex items-center justify-center text-[#1a1c1b] font-bold text-sm transition-transform group-hover:scale-105">
              {getInitials(profileData.name)}
            </div>
            <span className="hidden lg:block font-semibold text-[#d9fb06] text-lg">
              {profileData.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link
              to="/"
              className={`text-sm font-medium transition-colors hover:text-[#d9fb06] ${
                isActive('/') ? 'text-[#d9fb06]' : 'text-[#888680]'
              }`}
            >
              Trang chủ
            </Link>
            <Link
              to="/blog"
              className={`text-sm font-medium transition-colors hover:text-[#d9fb06] ${
                isActive('/blog') ? 'text-[#d9fb06]' : 'text-[#888680]'
              }`}
            >
              Blog
            </Link>
            
            {/* Social Links */}
            <div className="flex items-center space-x-4 ml-6 pl-6 border-l border-[#3f4816]">
              <a
                href={`https://github.com/${profileData.social.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#888680] hover:text-[#d9fb06] transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href={`mailto:${profileData.social.email}`}
                className="text-[#888680] hover:text-[#d9fb06] transition-colors"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden text-[#888680] hover:text-[#d9fb06] transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-[#3f4816]/30">
            <nav className="flex flex-col space-y-4">
              <Link
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className={`text-sm font-medium transition-colors hover:text-[#d9fb06] ${
                  isActive('/') ? 'text-[#d9fb06]' : 'text-[#888680]'
                }`}
              >
                Trang chủ
              </Link>
              <Link
                to="/blog"
                onClick={() => setIsMenuOpen(false)}
                className={`text-sm font-medium transition-colors hover:text-[#d9fb06] ${
                  isActive('/blog') ? 'text-[#d9fb06]' : 'text-[#888680]'
                }`}
              >
                Blog
              </Link>
              
              {/* Mobile Social Links */}
              <div className="flex items-center space-x-4 pt-4 border-t border-[#3f4816]/30">
                <a
                  href={`https://github.com/${profileData.social.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#888680] hover:text-[#d9fb06] transition-colors"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </a>
                <a
                  href={`mailto:${profileData.social.email}`}
                  className="text-[#888680] hover:text-[#d9fb06] transition-colors"
                  aria-label="Email"
                >
                  <Mail size={20} />
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};