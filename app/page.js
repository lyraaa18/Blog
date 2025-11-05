"use client";

// import React, { useState, useEffect } from "react";
// import {
//   Search,
//   Moon,
//   Sun,
//   Menu,
//   X,
//   Calendar,
//   Tag,
//   ArrowRight,
//   Github,
//   Linkedin,
//   Mail,
// } from "lucide-react";

// // Sample blog posts data
// const samplePosts = [
//   {
//     id: 1,
//     title: "My First Blog Post",
//     date: "Nov 5, 2025",
//     tags: ["journal", "thoughts"],
//     excerpt: "This is where I pour my thoughts and small realizations...",
//   },
//   {
//     id: 2,
//     title: "Calm Coding Days",
//     date: "Nov 6, 2025",
//     tags: ["tech", "life"],
//     excerpt: "Balancing between technology and serenity is an art form...",
//   },
// ];

// export default function HomePage() {
//   const [darkMode, setDarkMode] = useState(false);

//   useEffect(() => {
//     document.body.classList.toggle("dark", darkMode);
//   }, [darkMode]);

//   return (
//     <main className="min-h-screen bg-white dark:bg-gray-900 transition">
//       <div className="max-w-3xl mx-auto py-10 px-6">
//         <header className="flex justify-between items-center mb-8">
//           <h1 className="text-2xl font-bold dark:text-white">Delvina’s Journal</h1>
//           <button
//             onClick={() => setDarkMode(!darkMode)}
//             className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
//           >
//             {darkMode ? <Sun /> : <Moon />}
//           </button>
//         </header>

//         {samplePosts.map((post) => (
//           <article
//             key={post.id}
//             className="mb-6 p-4 border border-gray-200 dark:border-gray-700 rounded-2xl"
//           >
//             <h2 className="text-xl font-semibold dark:text-gray-100">{post.title}</h2>
//             <p className="text-sm text-gray-500 dark:text-gray-400">{post.date}</p>
//             <p className="mt-2 text-gray-700 dark:text-gray-300">{post.excerpt}</p>
//           </article>
//         ))}
//       </div>
//     </main>
//   );
// }

import React, { useState, useEffect } from 'react';
import { Search, Moon, Sun, Menu, X, Calendar, Tag, ArrowRight, Github, Linkedin, Mail } from 'lucide-react';

// Sample blog posts data (nanti ini bisa diganti dengan parsing dari markdown files)
const samplePosts = [
  {
    id: 1,
    title: "On Learning and Unlearning",
    date: "2025-01-15",
    category: "journal",
    tags: ["reflection", "learning"],
    excerpt: "Sometimes the hardest part of learning isn't acquiring new knowledge—it's letting go of what we thought we knew.",
    content: "Full content here..."
  },
  {
    id: 2,
    title: "Digital Forensics: A Beginner's Perspective",
    date: "2025-01-10",
    category: "knowledge",
    tags: ["tech", "digital-forensics", "learning"],
    excerpt: "My journey into understanding how data leaves traces and how we can follow them.",
    content: "Full content here..."
  },
  {
    id: 3,
    title: "Building an IoT Weather Station",
    date: "2025-01-05",
    category: "projects",
    tags: ["iot", "coding", "project"],
    excerpt: "How I built a simple weather monitoring system using Arduino and cloud integration.",
    content: "Full content here..."
  },
  {
    id: 4,
    title: "Thoughts on Overthinking",
    date: "2024-12-28",
    category: "journal",
    tags: ["reflection", "mental-health"],
    excerpt: "Maybe overthinking isn't always bad. Maybe it's just the way some of us process the world.",
    content: "Full content here..."
  },
  {
    id: 5,
    title: "The Art of Note-Taking",
    date: "2024-12-20",
    category: "knowledge",
    tags: ["productivity", "learning"],
    excerpt: "Exploring different methods: Zettelkasten, Cornell, and finding what works for me.",
    content: "Full content here..."
  }
];

const quotes = [
  "Where thoughts meet logic and chaos.",
  "I overthink, but maybe that's how I find meaning.",
  "In the silence between thoughts, clarity emerges.",
  "Learning is not linear—it's a beautiful mess."
];

export default function PersonalBlog() {
  const [darkMode, setDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPost, setSelectedPost] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentQuote, setCurrentQuote] = useState(quotes[0]);

  useEffect(() => {
    setCurrentQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  const categories = [
    { id: 'all', name: 'All', icon: '📚' },
    { id: 'journal', name: 'Journal', icon: '📝' },
    { id: 'knowledge', name: 'Knowledge', icon: '💡' },
    { id: 'projects', name: 'Projects', icon: '🚀' }
  ];

  const filteredPosts = samplePosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const NavBar = () => (
    <nav className={`sticky top-0 z-50 backdrop-blur-md ${darkMode ? 'bg-slate-900/90 border-slate-800' : 'bg-white/90 border-sage-200'} border-b transition-colors`}>
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button 
            onClick={() => { setCurrentPage('home'); setSelectedPost(null); }}
            className={`text-xl font-serif ${darkMode ? 'text-white' : 'text-charcoal'} hover:opacity-70 transition-opacity`}
          >
            Thoughts & Logic
          </button>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {['home', 'journal', 'knowledge', 'projects', 'about'].map(page => (
              <button
                key={page}
                onClick={() => { setCurrentPage(page); setSelectedPost(null); }}
                className={`capitalize ${darkMode ? 'text-sage-300 hover:text-white' : 'text-charcoal hover:text-sage-700'} transition-colors ${currentPage === page ? 'font-medium' : ''}`}
              >
                {page}
              </button>
            ))}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-full ${darkMode ? 'bg-slate-800 text-yellow-400' : 'bg-sage-100 text-slate-700'} transition-all hover:scale-110`}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 space-y-3">
            {['home', 'journal', 'knowledge', 'projects', 'about'].map(page => (
              <button
                key={page}
                onClick={() => { setCurrentPage(page); setSelectedPost(null); setMobileMenuOpen(false); }}
                className={`block w-full text-left capitalize py-2 ${currentPage === page ? 'font-medium' : ''}`}
              >
                {page}
              </button>
            ))}
          </div>
        )}
      </div>
    </nav>
  );

  const HomePage = () => (
    <div className="space-y-12 animate-fadeIn">
      <div className={`text-center py-16 ${darkMode ? 'text-sage-300' : 'text-charcoal'}`}>
        <h1 className="text-4xl md:text-5xl font-serif mb-4 leading-tight">
          Welcome to My Mind
        </h1>
        <p className="text-lg md:text-xl opacity-80 italic max-w-2xl mx-auto">
          "{currentQuote}"
        </p>
      </div>

      <div className="space-y-6">
        <h2 className={`text-2xl font-serif ${darkMode ? 'text-white' : 'text-charcoal'}`}>
          Recent Thoughts
        </h2>
        <div className="grid gap-6">
          {samplePosts.slice(0, 3).map(post => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );

  const PostsPage = () => (
    <div className="space-y-8 animate-fadeIn">
      <div className="space-y-4">
        <h1 className={`text-3xl md:text-4xl font-serif ${darkMode ? 'text-white' : 'text-charcoal'}`}>
          {currentPage === 'journal' && 'Journal & Reflections'}
          {currentPage === 'knowledge' && 'Knowledge & Notes'}
          {currentPage === 'projects' && 'Projects & Experiments'}
        </h1>
        
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 opacity-50" size={20} />
          <input
            type="text"
            placeholder="Search posts, tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`w-full pl-12 pr-4 py-3 rounded-lg ${darkMode ? 'bg-slate-800 border-slate-700 text-white' : 'bg-white border-sage-200 text-charcoal'} border focus:outline-none focus:ring-2 focus:ring-sage-400 transition-all`}
          />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full transition-all ${
                selectedCategory === cat.id
                  ? darkMode ? 'bg-sage-700 text-white' : 'bg-sage-600 text-white'
                  : darkMode ? 'bg-slate-800 text-sage-300' : 'bg-sage-100 text-charcoal'
              }`}
            >
              {cat.icon} {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6">
        {filteredPosts.length > 0 ? (
          filteredPosts.map(post => <PostCard key={post.id} post={post} />)
        ) : (
          <p className={`text-center py-12 ${darkMode ? 'text-sage-400' : 'text-charcoal opacity-60'}`}>
            No posts found. Try a different search or category.
          </p>
        )}
      </div>
    </div>
  );

  const PostCard = ({ post }) => (
    <div
      onClick={() => setSelectedPost(post)}
      className={`p-6 rounded-lg cursor-pointer transition-all hover:scale-[1.02] ${
        darkMode ? 'bg-slate-800 hover:bg-slate-750' : 'bg-white hover:bg-sage-50'
      } border ${darkMode ? 'border-slate-700' : 'border-sage-200'} group`}
    >
      <div className="flex items-start justify-between mb-3">
        <span className={`text-xs uppercase tracking-wide ${darkMode ? 'text-sage-400' : 'text-sage-700'}`}>
          {post.category}
        </span>
        <div className={`flex items-center gap-2 text-sm ${darkMode ? 'text-sage-500' : 'text-charcoal opacity-60'}`}>
          <Calendar size={14} />
          {post.date}
        </div>
      </div>
      
      <h3 className={`text-xl font-serif mb-2 ${darkMode ? 'text-white' : 'text-charcoal'} group-hover:text-sage-600 transition-colors`}>
        {post.title}
      </h3>
      
      <p className={`mb-4 ${darkMode ? 'text-sage-300' : 'text-charcoal opacity-80'}`}>
        {post.excerpt}
      </p>
      
      <div className="flex flex-wrap gap-2">
        {post.tags.map(tag => (
          <span
            key={tag}
            className={`text-xs px-3 py-1 rounded-full ${darkMode ? 'bg-slate-700 text-sage-400' : 'bg-sage-100 text-sage-800'}`}
          >
            #{tag}
          </span>
        ))}
      </div>
    </div>
  );

  const PostDetailPage = () => (
    <div className="animate-fadeIn">
      <button
        onClick={() => setSelectedPost(null)}
        className={`mb-6 flex items-center gap-2 ${darkMode ? 'text-sage-400 hover:text-white' : 'text-charcoal hover:text-sage-700'} transition-colors`}
      >
        ← Back to posts
      </button>
      
      <article className="max-w-3xl">
        <span className={`text-xs uppercase tracking-wide ${darkMode ? 'text-sage-400' : 'text-sage-700'}`}>
          {selectedPost.category}
        </span>
        
        <h1 className={`text-4xl font-serif mt-2 mb-4 ${darkMode ? 'text-white' : 'text-charcoal'}`}>
          {selectedPost.title}
        </h1>
        
        <div className={`flex items-center gap-4 mb-8 pb-8 border-b ${darkMode ? 'border-slate-700 text-sage-400' : 'border-sage-200 text-charcoal opacity-70'}`}>
          <div className="flex items-center gap-2">
            <Calendar size={16} />
            {selectedPost.date}
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedPost.tags.map(tag => (
              <span key={tag} className="text-sm">#{tag}</span>
            ))}
          </div>
        </div>
        
        <div className={`prose ${darkMode ? 'prose-invert' : ''} max-w-none`}>
          <p className="text-lg leading-relaxed">{selectedPost.excerpt}</p>
          <p className="mt-6 leading-relaxed">
            This is where the full content of your markdown post would be rendered. 
            You can use a markdown parser like `react-markdown` or `marked` to convert 
            your `.md` files into beautiful HTML.
          </p>
          <p className="mt-4 leading-relaxed">
            Your thoughts, reflections, and knowledge would flow here with proper 
            formatting, code blocks, images, and all the markdown goodness.
          </p>
        </div>
      </article>
    </div>
  );

  const AboutPage = () => (
    <div className="max-w-3xl mx-auto space-y-8 animate-fadeIn">
      <div className="text-center space-y-4">
        <div className={`w-32 h-32 mx-auto rounded-full ${darkMode ? 'bg-slate-800' : 'bg-sage-200'} flex items-center justify-center text-5xl`}>
          👤
        </div>
        <h1 className={`text-3xl font-serif ${darkMode ? 'text-white' : 'text-charcoal'}`}>
          About Me
        </h1>
      </div>

      <div className={`prose ${darkMode ? 'prose-invert' : ''} max-w-none ${darkMode ? 'text-sage-300' : 'text-charcoal'}`}>
        <p className="text-lg leading-relaxed">
          Hi, I'm [Your Name]. This is my personal space where I document my journey through 
          technology, learning, and self-reflection.
        </p>
        
        <p className="leading-relaxed">
          I'm passionate about digital forensics, IoT projects, and the art of continuous learning. 
          I believe in the power of overthinking—not as a weakness, but as a tool for deeper 
          understanding.
        </p>

        <p className="leading-relaxed">
          This blog is my attempt to organize chaos, share knowledge, and connect with others 
          who see the world through a similar lens.
        </p>
      </div>

      <div className={`flex justify-center gap-6 pt-8 ${darkMode ? 'text-sage-400' : 'text-charcoal'}`}>
        <a href="#" className="hover:text-sage-600 transition-colors" title="GitHub">
          <Github size={28} />
        </a>
        <a href="#" className="hover:text-sage-600 transition-colors" title="LinkedIn">
          <Linkedin size={28} />
        </a>
        <a href="#" className="hover:text-sage-600 transition-colors" title="Email">
          <Mail size={28} />
        </a>
      </div>
    </div>
  );

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      darkMode ? 'bg-slate-900 text-white' : 'bg-beige text-charcoal'
    }`}>
      <NavBar />
      
      <main className="max-w-6xl mx-auto px-6 py-12">
        {selectedPost ? (
          <PostDetailPage />
        ) : currentPage === 'home' ? (
          <HomePage />
        ) : currentPage === 'about' ? (
          <AboutPage />
        ) : (
          <PostsPage />
        )}
      </main>

      <footer className={`mt-20 py-8 border-t ${darkMode ? 'border-slate-800 text-sage-500' : 'border-sage-200 text-charcoal opacity-60'} text-center text-sm`}>
        <p>© 2025 Thoughts & Logic. Built with care and curiosity.</p>
      </footer>

      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Inter:wght@300;400;500;600&display=swap');
        
        * {
          font-family: 'Inter', sans-serif;
        }
        
        .font-serif {
          font-family: 'Playfair Display', serif;
        }
        
        .bg-beige {
          background-color: #F5F5F0;
        }
        
        .text-charcoal {
          color: #2C2C2C;
        }
        
        .text-sage-300 {
          color: #C5D5C5;
        }
        
        .text-sage-400 {
          color: #A8BDA8;
        }
        
        .text-sage-500 {
          color: #8BA68B;
        }
        
        .bg-sage-100 {
          background-color: #E8F0E8;
        }
        
        .bg-sage-200 {
          background-color: #D4E4D4;
        }
        
        .border-sage-200 {
          border-color: #D4E4D4;
        }
        
        .text-sage-600 {
          color: #6B8E6B;
        }
        
        .bg-sage-600 {
          background-color: #6B8E6B;
        }
        
        .text-sage-700 {
          color: #567856;
        }
        
        .bg-sage-700 {
          background-color: #567856;
        }
        
        .hover\:text-sage-700:hover {
          color: #567856;
        }
        
        .hover\:text-sage-600:hover {
          color: #6B8E6B;
        }
        
        .hover\:bg-sage-50:hover {
          background-color: #F0F5F0;
        }
        
        .bg-slate-750 {
          background-color: #1E293B;
        }
        
        .focus\:ring-sage-400:focus {
          --tw-ring-color: #A8BDA8;
        }
        
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
        
        .prose {
          line-height: 1.8;
        }
        
        .prose p {
          margin-bottom: 1.25em;
        }
      `}</style>
    </div>
  );
}