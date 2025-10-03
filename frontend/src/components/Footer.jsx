import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Github, Heart } from 'lucide-react';
import { profileData } from '../data/mock';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1a1c1b] border-t border-[#3f4816]/30">
      <div className="container mx-auto px-5 lg:px-10 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* About Section */}
          <div className="space-y-4">
            <h3 className="text-[#d9fb06] text-lg font-semibold">
              Về Blog
            </h3>
            <p className="text-[#888680] text-sm leading-relaxed">
              {profileData.description}
            </p>
            <div className="flex items-center space-x-4">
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
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-[#d9fb06] text-lg font-semibold">
              Liên kết nhanh
            </h3>
            <nav className="space-y-2">
              <Link
                to="/"
                className="block text-[#888680] hover:text-[#d9fb06] text-sm transition-colors"
              >
                Trang chủ
              </Link>
              <Link
                to="/blog"
                className="block text-[#888680] hover:text-[#d9fb06] text-sm transition-colors"
              >
                Tất cả bài viết
              </Link>
              <a
                href={`mailto:${profileData.social.email}`}
                className="block text-[#888680] hover:text-[#d9fb06] text-sm transition-colors"
              >
                Liên hệ
              </a>
            </nav>
          </div>

          {/* Skills */}
          <div className="space-y-4">
            <h3 className="text-[#d9fb06] text-lg font-semibold">
              Kỹ năng
            </h3>
            <div className="flex flex-wrap gap-2">
              {profileData.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-[#3f4816] text-[#d9fb06] text-xs font-medium rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-12 pt-8 border-t border-[#3f4816]/30">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0">
            <p className="text-[#888680] text-sm">
              © {currentYear} {profileData.name}. Tất cả các quyền được bảo lưu.
            </p>
            <div className="flex items-center space-x-1 text-[#888680] text-sm">
              <span>Được xây dựng với</span>
              <Heart size={16} className="text-red-500 fill-current" />
              <span>và React</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};