import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { useDarkMode } from '../shared/useDarkMode';

gsap.registerPlugin(ScrollTrigger);

const SuccessStoriesPage = () => {
  const { darkMode } = useDarkMode();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const sectionRef = useRef(null);

  const successStories = [
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'Software Engineer',
      company: 'Google',
      category: 'career-change',
      image: '/success1.jpg',
      beforeTitle: 'Marketing Manager',
      afterTitle: 'Software Engineer',
      duration: '6 months',
      quote: 'PraktikaX transformed my career completely. The hands-on projects and mentorship helped me transition from marketing to tech.',
      achievements: ['Salary increased by 150%', 'Landed job at Google', 'Built 10+ portfolio projects'],
      skills: ['Python', 'JavaScript', 'React', 'Node.js'],
      rating: 5
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Data Scientist',
      company: 'Amazon',
      category: 'upskilling',
      image: '/success2.jpg',
      beforeTitle: 'Business Analyst',
      afterTitle: 'Data Scientist',
      duration: '4 months',
      quote: 'The data science program gave me the practical skills I needed to advance in my career. Real-world projects made all the difference.',
      achievements: ['Promoted to Senior Data Scientist', 'Led ML projects', 'Published research papers'],
      skills: ['Python', 'Machine Learning', 'SQL', 'Tableau'],
      rating: 5
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Product Manager',
      company: 'Microsoft',
      category: 'leadership',
      image: '/success3.jpg',
      beforeTitle: 'Developer',
      afterTitle: 'Product Manager',
      duration: '3 months',
      quote: 'The product management course helped me transition from technical to strategic roles. I now lead product teams.',
      achievements: ['Managing $5M product line', 'Team of 15 engineers', 'Launched 3 successful products'],
      skills: ['Product Strategy', 'Agile', 'Data Analysis', 'Leadership'],
      rating: 5
    },
    {
      id: 4,
      name: 'David Kim',
      role: 'Full Stack Developer',
      company: 'Startup',
      category: 'entrepreneurship',
      image: '/success4.jpg',
      beforeTitle: 'Student',
      afterTitle: 'Founder & Developer',
      duration: '8 months',
      quote: 'I started with zero coding experience and now I run my own tech startup. The bootcamp gave me everything I needed.',
      achievements: ['Founded successful startup', 'Raised $500K funding', 'Built product from scratch'],
      skills: ['React', 'Node.js', 'MongoDB', 'AWS'],
      rating: 5
    },
    {
      id: 5,
      name: 'Lisa Thompson',
      role: 'UX Designer',
      company: 'Apple',
      category: 'creative',
      image: '/success5.jpg',
      beforeTitle: 'Graphic Designer',
      afterTitle: 'UX Designer',
      duration: '5 months',
      quote: 'The UX design program helped me understand user psychology and create amazing digital experiences.',
      achievements: ['Apple Design Award', '10M+ users impacted', 'Design system implementation'],
      skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems'],
      rating: 5
    },
    {
      id: 6,
      name: 'James Wilson',
      role: 'DevOps Engineer',
      company: 'Netflix',
      category: 'technical',
      image: '/success6.jpg',
      beforeTitle: 'System Administrator',
      afterTitle: 'DevOps Engineer',
      duration: '4 months',
      quote: 'The DevOps certification program was exactly what I needed to modernize my skills and advance my career.',
      achievements: ['Reduced deployment time by 80%', 'Implemented CI/CD pipelines', 'Led cloud migration'],
      skills: ['Docker', 'Kubernetes', 'AWS', 'Jenkins'],
      rating: 5
    }
  ];

  const categories = [
    { id: 'all', name: 'All Stories', icon: '🌟' },
    { id: 'career-change', name: 'Career Change', icon: '🔄' },
    { id: 'upskilling', name: 'Upskilling', icon: '📈' },
    { id: 'leadership', name: 'Leadership', icon: '👔' },
    { id: 'entrepreneurship', name: 'Entrepreneurship', icon: '🚀' },
    { id: 'creative', name: 'Creative', icon: '🎨' },
    { id: 'technical', name: 'Technical', icon: '⚙️' }
  ];

  const filteredStories = successStories.filter(story => 
    selectedCategory === 'all' || story.category === selectedCategory
  );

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
      ".story-card",
      { 
        y: 80, 
        opacity: 0, 
        scale: 0.9,
        rotationX: -15
      },
      { 
        y: 0, 
        opacity: 1, 
        scale: 1,
        rotationX: 0,
        duration: 1,
        stagger: 0.2,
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
              Success Stories
            </motion.h1>
            <motion.p 
              className={`text-xl md:text-2xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} max-w-3xl mx-auto`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Real people, real results. See how our learners transformed their careers with PraktikaX
            </motion.p>
          </div>

          {/* Category Filter */}
          <motion.div 
            className="flex flex-wrap justify-center gap-3 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${selectedCategory === category.id ? 'bg-gradient-to-r from-teal-500 to-orange-500 text-white' : darkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-white text-gray-700 hover:bg-gray-100'} shadow-lg`}
              >
                <span className="mr-2">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Success Stories Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AnimatePresence>
              {filteredStories.map((story, index) => (
                <motion.div
                  key={story.id}
                  className="story-card"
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
                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-r from-teal-500 to-orange-500 flex items-center justify-center text-white text-2xl font-bold">
                          {story.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                            {story.name}
                          </h3>
                          <p className={`${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                            {story.role} at {story.company}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {[...Array(story.rating)].map((_, i) => (
                          <span key={i} className="text-yellow-500">⭐</span>
                        ))}
                      </div>
                    </div>

                    {/* Quote */}
                    <blockquote className={`text-lg italic mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                      "{story.quote}"
                    </blockquote>

                    {/* Career Transition */}
                    <div className={`mb-6 p-4 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                      <div className="flex items-center justify-between">
                        <div className="text-center">
                          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Before</p>
                          <p className={`font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            {story.beforeTitle}
                          </p>
                        </div>
                        <div className="flex-1 px-4">
                          <div className="h-px bg-gradient-to-r from-teal-500 to-orange-500" />
                          <p className={`text-xs text-center mt-1 ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                            {story.duration}
                          </p>
                        </div>
                        <div className="text-center">
                          <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>After</p>
                          <p className={`font-medium ${darkMode ? 'text-green-400' : 'text-green-600'}`}>
                            {story.afterTitle}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Achievements */}
                    <div className="mb-6">
                      <h4 className={`font-medium mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        Key Achievements:
                      </h4>
                      <ul className="space-y-2">
                        {story.achievements.map((achievement, i) => (
                          <li key={i} className={`flex items-center gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            <span className="text-green-500">✓</span>
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Skills */}
                    <div className="mb-6">
                      <h4 className={`font-medium mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        Skills Learned:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {story.skills.map((skill, i) => (
                          <span
                            key={i}
                            className={`px-3 py-1 rounded-full text-sm ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700'}`}
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* CTA */}
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-3 bg-gradient-to-r from-teal-500 to-orange-500 text-white rounded-xl font-medium hover:from-teal-600 hover:to-orange-600 transition-all"
                    >
                      Read Full Story
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`p-12 rounded-3xl ${darkMode ? 'bg-gradient-to-r from-gray-800 to-gray-700' : 'bg-gradient-to-r from-teal-50 to-orange-50'} border ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}
          >
            <h2 className={`text-3xl md:text-4xl font-bold text-center mb-12 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Impact by Numbers
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-teal-500 mb-2">10,000+</div>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Success Stories</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-500 mb-2">85%</div>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Career Placement</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-teal-500 mb-2">150%</div>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Avg Salary Increase</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-orange-500 mb-2">500+</div>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>Hiring Partners</p>
              </div>
            </div>
          </motion.div>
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
              Ready to Write Your Success Story?
            </h2>
            <p className={`text-xl mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Join thousands of professionals who transformed their careers with PraktikaX
            </p>
            <Link to="/join-us">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-teal-500 to-orange-500 text-white rounded-xl font-medium hover:from-teal-600 hover:to-orange-600 transition-all"
              >
                Start Your Journey
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default SuccessStoriesPage;
