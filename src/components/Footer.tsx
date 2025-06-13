import React from 'react';
import { Github, Twitter, BookOpen, Coffee, Heart } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const Footer: React.FC = () => {
  const socialLinks = [
    {
      name: 'GitHub',
      url: portfolioData.social.github,
      icon: Github,
      color: 'hover:text-gray-300'
    },
    {
      name: 'Twitter/X',
      url: portfolioData.social.twitter,
      icon: Twitter,
      color: 'hover:text-blue-400'
    },
    {
      name: 'Medium',
      url: portfolioData.social.medium,
      icon: BookOpen,
      color: 'hover:text-green-400'
    },
    {
      name: 'Buy Me a Coffee',
      url: portfolioData.social.buymeacoffee,
      icon: Coffee,
      color: 'hover:text-yellow-400'
    }
  ];

  return (
    <footer className="bg-netflix-black border-t border-netflix-gray py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
          {/* Logo/Name */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-bold text-white mb-2 font-montserrat">
              Hatman
            </h3>
            <p className="text-netflix-lightgray font-montserrat">
              Senior Software Developer
            </p>
          </div>

          {/* Social Links */}
          <div className="flex space-x-6">
            {socialLinks.map((social) => {
              const IconComponent = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`text-netflix-lightgray ${social.color} transition-colors duration-300 transform hover:scale-110`}
                  aria-label={social.name}
                >
                  <IconComponent size={24} />
                </a>
              );
            })}
          </div>

          {/* Quick Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <button
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-netflix-lightgray hover:text-white transition-colors duration-300 font-montserrat"
            >
              About
            </button>
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-netflix-lightgray hover:text-white transition-colors duration-300 font-montserrat"
            >
              Projects
            </button>
            <button
              onClick={() => document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-netflix-lightgray hover:text-white transition-colors duration-300 font-montserrat"
            >
              Experience
            </button>
            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="text-netflix-lightgray hover:text-white transition-colors duration-300 font-montserrat"
            >
              Contact
            </button>
          </div>
        </div>

        <div className="border-t border-netflix-gray mt-8 pt-8 text-center">
          <p className="text-netflix-lightgray text-sm font-montserrat flex items-center justify-center">
            Built with <Heart size={16} className="mx-2 text-netflix-red" /> using React & Tailwind CSS
          </p>
          <p className="text-netflix-lightgray/60 text-xs mt-2 font-montserrat">
            © 2024 Hatman. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;