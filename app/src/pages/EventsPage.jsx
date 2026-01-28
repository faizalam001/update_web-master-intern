import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { useDarkMode } from '../shared/useDarkMode';

gsap.registerPlugin(ScrollTrigger);

const EventsPage = () => {
  const { darkMode } = useDarkMode();
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const sectionRef = useRef(null);

  const events = [
    {
      id: 1,
      title: 'AI & Machine Learning Summit 2024',
      type: 'conference',
      date: '2024-03-15',
      time: '9:00 AM - 6:00 PM',
      location: 'Virtual',
      price: 99,
      image: '/event1.jpg',
      description: 'Join industry leaders for a deep dive into the latest AI and ML trends, technologies, and applications.',
      speakers: ['Dr. Sarah Chen', 'Prof. Michael Roberts', 'Lisa Anderson'],
      attendees: 500,
      category: 'technology',
      featured: true,
      tags: ['AI', 'Machine Learning', 'Deep Learning', 'Neural Networks']
    },
    {
      id: 2,
      title: 'Web Development Bootcamp',
      type: 'workshop',
      date: '2024-03-20',
      time: '10:00 AM - 4:00 PM',
      location: 'New York',
      price: 149,
      image: '/event2.jpg',
      description: 'Intensive hands-on workshop covering modern web development with React, Node.js, and cloud deployment.',
      speakers: ['John Smith', 'Emily Davis'],
      attendees: 50,
      category: 'development',
      featured: false,
      tags: ['React', 'Node.js', 'JavaScript', 'Full Stack']
    },
    {
      id: 3,
      title: 'Data Science Career Fair',
      type: 'career-fair',
      date: '2024-03-25',
      time: '1:00 PM - 5:00 PM',
      location: 'San Francisco',
      price: 0,
      image: '/event3.jpg',
      description: 'Connect with top tech companies hiring data scientists and analysts. Network with recruiters and hiring managers.',
      speakers: ['HR Teams from Google, Amazon, Microsoft'],
      attendees: 300,
      category: 'career',
      featured: false,
      tags: ['Data Science', 'Career', 'Networking', 'Jobs']
    },
    {
      id: 4,
      title: 'Product Management Masterclass',
      type: 'webinar',
      date: '2024-04-01',
      time: '2:00 PM - 3:30 PM',
      location: 'Virtual',
      price: 49,
      image: '/event4.jpg',
      description: 'Learn product management fundamentals from industry experts. Perfect for aspiring PMs and career switchers.',
      speakers: ['Rachel Green', 'Tom Wilson'],
      attendees: 200,
      category: 'business',
      featured: false,
      tags: ['Product Management', 'Strategy', 'Leadership']
    },
    {
      id: 5,
      title: 'Cybersecurity Workshop',
      type: 'workshop',
      date: '2024-04-05',
      time: '9:00 AM - 5:00 PM',
      location: 'London',
      price: 199,
      image: '/event5.jpg',
      description: 'Hands-on cybersecurity workshop covering ethical hacking, network security, and best practices.',
      speakers: ['Security Expert Team'],
      attendees: 40,
      category: 'security',
      featured: false,
      tags: ['Cybersecurity', 'Ethical Hacking', 'Network Security']
    },
    {
      id: 6,
      title: 'Women in Tech Conference',
      type: 'conference',
      date: '2024-04-10',
      time: '10:00 AM - 7:00 PM',
      location: 'Virtual',
      price: 79,
      image: '/event6.jpg',
      description: 'Celebrating and empowering women in technology. Keynotes, panels, and networking sessions.',
      speakers: ['Industry Leaders', 'Tech Innovators'],
      attendees: 1000,
      category: 'community',
      featured: true,
      tags: ['Women in Tech', 'Diversity', 'Leadership', 'Networking']
    }
  ];

  const filters = [
    { id: 'all', name: 'All Events', icon: '📅' },
    { id: 'conference', name: 'Conferences', icon: '🎤' },
    { id: 'workshop', name: 'Workshops', icon: '🛠️' },
    { id: 'webinar', name: 'Webinars', icon: '💻' },
    { id: 'career-fair', name: 'Career Fairs', icon: '💼' },
    { id: 'technology', name: 'Technology', icon: '🔧' },
    { id: 'business', name: 'Business', icon: '📊' }
  ];

  const filteredEvents = events.filter(event => 
    selectedFilter === 'all' || event.type === selectedFilter || event.category === selectedFilter
  );

  const upcomingEvents = filteredEvents.filter(event => new Date(event.date) >= new Date());
  const featuredEvents = upcomingEvents.filter(event => event.featured);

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
      ".event-card",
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
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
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
              Upcoming Events
            </motion.h1>
            <motion.p 
              className={`text-xl md:text-2xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} max-w-3xl mx-auto`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Join our workshops, conferences, and webinars to learn, network, and grow your career
            </motion.p>
          </div>

          {/* Filter Buttons */}
          <motion.div 
            className="flex flex-wrap justify-center gap-3 mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            {filters.map(filter => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all ${selectedFilter === filter.id ? 'bg-gradient-to-r from-teal-500 to-orange-500 text-white' : darkMode ? 'bg-gray-800 text-gray-300 hover:bg-gray-700' : 'bg-white text-gray-700 hover:bg-gray-100'} shadow-lg`}
              >
                <span className="mr-2">{filter.icon}</span>
                {filter.name}
              </button>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Featured Events */}
      {featuredEvents.length > 0 && (
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <motion.h2 
              className={`text-3xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-gray-900'}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Featured Events
            </motion.h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <AnimatePresence>
                {featuredEvents.map((event, index) => (
                  <motion.div
                    key={event.id}
                    className="event-card"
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
                          {event.type.replace('-', ' ').toUpperCase()}
                        </span>
                      </div>
                      
                      <h3 className={`text-2xl font-bold mb-3 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {event.title}
                      </h3>
                      
                      <p className={`mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                        {event.description}
                      </p>
                      
                      <div className="space-y-3 mb-6">
                        <div className={`flex items-center gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                          <span>📅</span>
                          <span>{formatDate(event.date)}</span>
                        </div>
                        <div className={`flex items-center gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                          <span>⏰</span>
                          <span>{event.time}</span>
                        </div>
                        <div className={`flex items-center gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                          <span>📍</span>
                          <span>{event.location}</span>
                        </div>
                        <div className={`flex items-center gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                          <span>👥</span>
                          <span>{event.attendees} attendees expected</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between mb-6">
                        <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          {event.price === 0 ? 'FREE' : `$${event.price}`}
                        </div>
                        <div className="flex gap-2">
                          {event.tags.slice(0, 3).map((tag, i) => (
                            <span
                              key={i}
                              className={`px-2 py-1 rounded text-xs ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-full py-3 bg-gradient-to-r from-teal-500 to-orange-500 text-white rounded-xl font-medium hover:from-teal-600 hover:to-orange-600 transition-all"
                      >
                        Register Now
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>
      )}

      {/* All Events Grid */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.h2 
            className={`text-3xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-gray-900'}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            All Upcoming Events
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {upcomingEvents.map((event, index) => (
                <motion.div
                  key={event.id}
                  className="event-card"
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
                        {event.type.replace('-', ' ').toUpperCase()}
                      </span>
                      {event.featured && (
                        <span className="px-2 py-1 bg-gradient-to-r from-teal-500 to-orange-500 text-white rounded text-xs font-medium">
                          Featured
                        </span>
                      )}
                    </div>
                    
                    <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {event.title}
                    </h3>
                    
                    <p className={`mb-4 text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {event.description.length > 100 ? `${event.description.substring(0, 100)}...` : event.description}
                    </p>
                    
                    <div className="space-y-2 mb-4 text-sm">
                      <div className={`flex items-center gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        <span>📅</span>
                        <span>{new Date(event.date).toLocaleDateString()}</span>
                      </div>
                      <div className={`flex items-center gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        <span>📍</span>
                        <span>{event.location}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between mb-4">
                      <div className={`text-lg font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        {event.price === 0 ? 'FREE' : `$${event.price}`}
                      </div>
                      <div className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                        {event.attendees} attending
                      </div>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full py-2 bg-gradient-to-r from-teal-500 to-orange-500 text-white rounded-lg font-medium hover:from-teal-600 hover:to-orange-600 transition-all"
                    >
                      Learn More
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
              Host an Event with Us
            </h2>
            <p className={`text-xl mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Partner with PraktikaX to reach thousands of professionals and students
            </p>
            <Link to="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-gradient-to-r from-teal-500 to-orange-500 text-white rounded-xl font-medium hover:from-teal-600 hover:to-orange-600 transition-all"
              >
                Become a Partner
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default EventsPage;
