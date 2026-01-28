import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { useDarkMode } from '../shared/useDarkMode';

gsap.registerPlugin(ScrollTrigger);

const BlogPage = () => {
  const { darkMode } = useDarkMode();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const sectionRef = useRef(null);

  const blogPosts = [
    {
      id: 1,
      title: 'The Future of Artificial Intelligence in Education',
      excerpt: 'Exploring how AI is revolutionizing the learning experience and preparing students for tomorrow\'s workforce.',
      author: 'Dr. Sarah Chen',
      date: '2024-03-10',
      readTime: '8 min',
      category: 'technology',
      image: '/blog1.jpg',
      tags: ['AI', 'Education', 'Future Tech'],
      featured: true,
      views: 15420,
      likes: 892
    },
    {
      id: 2,
      title: 'Career Transition: From Marketing to Tech',
      excerpt: 'A step-by-step guide on how to successfully transition from a non-technical role to a thriving tech career.',
      author: 'Michael Rodriguez',
      date: '2024-03-08',
      readTime: '12 min',
      category: 'career',
      image: '/blog2.jpg',
      tags: ['Career Change', 'Tech', 'Professional Development'],
      featured: false,
      views: 8934,
      likes: 567
    },
    {
      id: 3,
      title: 'Mastering Remote Work: Best Practices for 2024',
      excerpt: 'Essential tips and strategies for staying productive and maintaining work-life balance in a remote environment.',
      author: 'Emily Thompson',
      date: '2024-03-05',
      readTime: '6 min',
      category: 'productivity',
      image: '/blog3.jpg',
      tags: ['Remote Work', 'Productivity', 'Work-Life Balance'],
      featured: false,
      views: 12450,
      likes: 723
    },
    {
      id: 4,
      title: 'Data Science Fundamentals: Getting Started',
      excerpt: 'Everything you need to know to begin your journey into the world of data science and analytics.',
      author: 'Prof. James Wilson',
      date: '2024-03-03',
      readTime: '15 min',
      category: 'data-science',
      image: '/blog4.jpg',
      tags: ['Data Science', 'Analytics', 'Beginner Guide'],
      featured: true,
      views: 18900,
      likes: 1203
    },
    {
      id: 5,
      title: 'The Rise of No-Code Development',
      excerpt: 'How no-code platforms are democratizing software development and enabling non-technical users to build applications.',
      author: 'Lisa Park',
      date: '2024-03-01',
      readTime: '10 min',
      category: 'development',
      image: '/blog5.jpg',
      tags: ['No-Code', 'Development', 'Innovation'],
      featured: false,
      views: 9876,
      likes: 645
    },
    {
      id: 6,
      title: 'Building a Personal Brand in Tech',
      excerpt: 'Strategies for establishing your professional presence and standing out in the competitive tech industry.',
      author: 'David Kim',
      date: '2024-02-28',
      readTime: '9 min',
      category: 'career',
      image: '/blog6.jpg',
      tags: ['Personal Branding', 'Career', 'Marketing'],
      featured: false,
      views: 7654,
      likes: 432
    },
    {
      id: 7,
      title: 'Cybersecurity Best Practices for Small Businesses',
      excerpt: 'Essential security measures every small business should implement to protect their digital assets.',
      author: 'Security Team',
      date: '2024-02-25',
      readTime: '11 min',
      category: 'security',
      image: '/blog7.jpg',
      tags: ['Cybersecurity', 'Small Business', 'Security'],
      featured: false,
      views: 11234,
      likes: 789
    },
    {
      id: 8,
      title: 'The Psychology of Learning: How We Actually Learn',
      excerpt: 'Understanding the cognitive processes behind effective learning and how to optimize your study habits.',
      author: 'Dr. Rachel Green',
      date: '2024-02-22',
      readTime: '14 min',
      category: 'education',
      image: '/blog8.jpg',
      tags: ['Psychology', 'Learning', 'Study Methods'],
      featured: true,
      views: 20156,
      likes: 1456
    }
  ];

  const categories = [
    { id: 'all', name: 'All Posts', icon: '📝' },
    { id: 'technology', name: 'Technology', icon: '💻' },
    { id: 'career', name: 'Career', icon: '🚀' },
    { id: 'data-science', name: 'Data Science', icon: '📊' },
    { id: 'development', name: 'Development', icon: '🛠️' },
    { id: 'education', name: 'Education', icon: '🎓' },
    { id: 'productivity', name: 'Productivity', icon: '⚡' },
    { id: 'security', name: 'Security', icon: '🔒' }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const featuredPosts = filteredPosts.filter(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  useEffect(() => {
    if (!sectionRef.current) return;
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }
    });
    
    tl.fromTo(
      ".blog-card",
      { 
        y: 80, 
        opacity: 0, 
        scale: 0.9,
        rotationY: -15
      },
      { 
        y: 0, 
        opacity: 1, 
        scale: 1,
        rotationY: 0,
        duration: 1,
        stagger: 0.15,
        ease: "back.out(1.7)"
      }
    );
    
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} transition-colors duration-300`} ref={sectionRef}>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-40 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 to-orange-500/10" />
        <motion.div 
          ref={ref}
          className="max-w-7xl mx-auto relative z-10"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-12">
            <motion.h1 
              className={`text-4xl md:text-6xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Blog & Insights
            </motion.h1>
            <motion.p 
              className={`text-xl md:text-2xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} max-w-3xl mx-auto`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Stay updated with the latest trends, insights, and expert advice in tech and career development
            </motion.p>
          </div>

          {/* Search and Filter */}
          <motion.div 
            className="max-w-4xl mx-auto mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Search articles..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className={`w-full px-6 py-4 rounded-xl border ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-900'} focus:outline-none focus:ring-2 focus:ring-teal-500`}
              />
              <div className="flex gap-2 flex-wrap">
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${selectedCategory === category.id ? 'bg-teal-500 text-white' : darkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                  >
                    <span className="mr-2">{category.icon}</span>
                    {category.name}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Posts */}
      {featuredPosts.length > 0 && (
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.h2 
              className={`text-3xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-gray-900'}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Featured Articles
            </motion.h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <AnimatePresence>
                {featuredPosts.map((post, index) => (
                  <motion.div
                    key={post.id}
                    className="blog-card"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -30 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ 
                      y: -10,
                      boxShadow: darkMode ? '0 30px 60px rgba(0,184,169,0.3)' : '0 30px 60px rgba(0,184,169,0.2)'
                    }}
                  >
                    <div className={`h-full p-8 rounded-3xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-xl border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                      <div className="flex items-start justify-between mb-4">
                        <span className="px-3 py-1 bg-gradient-to-r from-teal-500 to-orange-500 text-white rounded-full text-xs font-medium">
                          FEATURED
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
                          {post.category.replace('-', ' ').toUpperCase()}
                        </span>
                      </div>
                      
                      <h3 className={`text-2xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {post.title}
                      </h3>
                      
                      <p className={`mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {post.excerpt}
                      </p>
                      
                      <div className="flex items-center gap-4 mb-4 text-sm">
                        <span className={`flex items-center gap-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          <span>👤</span> {post.author}
                        </span>
                        <span className={`flex items-center gap-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          <span>📅</span> {formatDate(post.date)}
                        </span>
                        <span className={`flex items-center gap-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          <span>⏱️</span> {post.readTime}
                        </span>
                      </div>
                      
                      <div className="flex items-center justify-between mb-6">
                        <div className="flex gap-2">
                          {post.tags.slice(0, 3).map((tag, i) => (
                            <span
                              key={i}
                              className={`px-2 py-1 rounded text-xs ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <span className={`flex items-center gap-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            <span>👁️</span> {post.views.toLocaleString()}
                          </span>
                          <span className={`flex items-center gap-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            <span>❤️</span> {post.likes}
                          </span>
                        </div>
                      </div>
                      
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full py-3 bg-gradient-to-r from-teal-500 to-orange-500 text-white rounded-xl font-medium hover:from-teal-600 hover:to-orange-600 transition-all"
                      >
                        Read Article
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>
      )}

      {/* Regular Posts Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            className={`text-3xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-gray-900'}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Latest Articles
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {regularPosts.map((post, index) => (
                <motion.div
                  key={post.id}
                  className="blog-card"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ 
                    y: -10,
                    boxShadow: darkMode ? '0 20px 40px rgba(0,184,169,0.3)' : '0 20px 40px rgba(0,184,169,0.2)'
                  }}
                >
                  <div className={`h-full p-6 rounded-2xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <div className="flex items-start justify-between mb-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
                        {post.category.replace('-', ' ').toUpperCase()}
                      </span>
                    </div>
                    
                    <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {post.title}
                    </h3>
                    
                    <p className={`mb-4 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {post.excerpt.length > 120 ? `${post.excerpt.substring(0, 120)}...` : post.excerpt}
                    </p>
                    
                    <div className="flex items-center gap-3 mb-4 text-xs">
                      <span className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {post.author}
                      </span>
                      <span className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {formatDate(post.date)}
                      </span>
                      <span className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {post.readTime}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex gap-2">
                        {post.tags.slice(0, 2).map((tag, i) => (
                          <span
                            key={i}
                            className={`px-2 py-1 rounded text-xs ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          {post.views.toLocaleString()}
                        </span>
                        <span className={`${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                          {post.likes}
                        </span>
                      </div>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-2 bg-gradient-to-r from-teal-500 to-orange-500 text-white rounded-lg font-medium hover:from-teal-600 hover:to-orange-600 transition-all"
                    >
                      Read More
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`p-12 rounded-3xl ${darkMode ? 'bg-gradient-to-r from-gray-800 to-gray-700' : 'bg-gradient-to-r from-teal-50 to-orange-50'} border ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}
          >
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Stay Updated
            </h2>
            <p className={`text-xl mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Get the latest articles and insights delivered to your inbox
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className={`flex-1 px-6 py-3 rounded-xl border ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-900'} focus:outline-none focus:ring-2 focus:ring-teal-500`}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 bg-gradient-to-r from-teal-500 to-orange-500 text-white rounded-xl font-medium hover:from-teal-600 hover:to-orange-600 transition-all"
              >
                Subscribe
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default BlogPage;
