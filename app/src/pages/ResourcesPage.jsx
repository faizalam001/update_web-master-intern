import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { useDarkMode } from '../shared/useDarkMode';

gsap.registerPlugin(ScrollTrigger);

const ResourcesPage = () => {
  const { darkMode } = useDarkMode();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const sectionRef = useRef(null);

  const resources = [
    {
      id: 1,
      title: 'Python Programming Guide',
      category: 'programming',
      type: 'PDF',
      size: '2.5 MB',
      downloads: 1250,
      rating: 4.8,
      description: 'Comprehensive guide to Python programming for beginners',
      icon: '🐍',
      level: 'Beginner',
      duration: 'Self-paced'
    },
    {
      id: 2,
      title: 'Data Science Fundamentals',
      category: 'data-science',
      type: 'Video Course',
      size: '1.2 GB',
      downloads: 890,
      rating: 4.9,
      description: 'Learn the fundamentals of data science and machine learning',
      icon: '📊',
      level: 'Intermediate',
      duration: '8 hours'
    },
    {
      id: 3,
      title: 'Web Development Bootcamp',
      category: 'web-development',
      type: 'Interactive',
      size: 'Online',
      downloads: 2100,
      rating: 4.7,
      description: 'Complete web development bootcamp with hands-on projects',
      icon: '💻',
      level: 'Beginner',
      duration: '12 weeks'
    },
    {
      id: 4,
      title: 'Machine Learning Algorithms',
      category: 'ai-ml',
      type: 'Code Repository',
      size: '450 MB',
      downloads: 650,
      rating: 4.6,
      description: 'Implementation of popular machine learning algorithms',
      icon: '🤖',
      level: 'Advanced',
      duration: 'Self-paced'
    },
    {
      id: 5,
      title: 'Digital Marketing Toolkit',
      category: 'marketing',
      type: 'Templates',
      size: '125 MB',
      downloads: 1800,
      rating: 4.5,
      description: 'Complete digital marketing templates and guides',
      icon: '📱',
      level: 'Intermediate',
      duration: 'Self-paced'
    },
    {
      id: 6,
      title: 'Business Analytics Course',
      category: 'business',
      type: 'Video Course',
      size: '800 MB',
      downloads: 920,
      rating: 4.8,
      description: 'Master business analytics with real-world case studies',
      icon: '📈',
      level: 'Intermediate',
      duration: '6 hours'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Resources', icon: '📚' },
    { id: 'programming', name: 'Programming', icon: '💻' },
    { id: 'data-science', name: 'Data Science', icon: '📊' },
    { id: 'web-development', name: 'Web Development', icon: '🌐' },
    { id: 'ai-ml', name: 'AI & ML', icon: '🤖' },
    { id: 'marketing', name: 'Marketing', icon: '📱' },
    { id: 'business', name: 'Business', icon: '💼' }
  ];

  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || resource.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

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
      ".resource-card",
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

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-50'} transition-colors duration-300`} ref={sectionRef}>
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20 px-4 sm:px-6 lg:px-8">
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
              Learning Resources
            </motion.h1>
            <motion.p 
              className={`text-xl md:text-2xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} max-w-3xl mx-auto`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Access comprehensive learning materials, guides, and tools to accelerate your career growth
            </motion.p>
          </div>

          {/* Search and Filter */}
          <motion.div 
            className="max-w-4xl mx-auto mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search resources..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className={`w-full px-6 py-4 rounded-xl border ${darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-900'} focus:outline-none focus:ring-2 focus:ring-teal-500`}
                />
              </div>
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

      {/* Resources Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {filteredResources.map((resource, index) => (
                <motion.div
                  key={resource.id}
                  className="resource-card"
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
                      <div className="text-4xl">{resource.icon}</div>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
                        {resource.type}
                      </span>
                    </div>
                    
                    <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {resource.title}
                    </h3>
                    
                    <p className={`mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {resource.description}
                    </p>
                    
                    <div className="flex items-center gap-4 mb-4 text-sm">
                      <span className={`flex items-center gap-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        <span>⭐</span> {resource.rating}
                      </span>
                      <span className={`flex items-center gap-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        <span>📥</span> {resource.downloads}
                      </span>
                      <span className={`flex items-center gap-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        <span>💾</span> {resource.size}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between mb-4">
                      <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        Level: {resource.level}
                      </span>
                      <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {resource.duration}
                      </span>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-3 bg-gradient-to-r from-teal-500 to-orange-500 text-white rounded-xl font-medium hover:from-teal-600 hover:to-orange-600 transition-all"
                    >
                      Download Resource
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`p-12 rounded-3xl ${darkMode ? 'bg-gradient-to-r from-gray-800 to-gray-700' : 'bg-gradient-to-r from-teal-50 to-orange-50'} border ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}
          >
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Need More Resources?
            </h2>
            <p className={`text-xl mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Join our premium membership to unlock exclusive content and personalized learning paths
            </p>
            <Link to="/join-us">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-teal-500 to-orange-500 text-white rounded-xl font-medium hover:from-teal-600 hover:to-orange-600 transition-all"
              >
                Get Premium Access
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ResourcesPage;
