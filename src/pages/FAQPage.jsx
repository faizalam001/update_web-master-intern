import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { useDarkMode } from '../shared/useDarkMode';

gsap.registerPlugin(ScrollTrigger);

const FAQPage = () => {
  const { darkMode } = useDarkMode();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedItems, setExpandedItems] = useState(new Set());
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const sectionRef = useRef(null);

  const faqData = [
    {
      id: 1,
      category: 'general',
      question: 'What is PraktikaX?',
      answer: 'PraktikaX is a comprehensive learning platform that offers industry-relevant courses, workshops, and career development programs. We provide hands-on training, mentorship, and job placement assistance to help individuals advance their careers in technology and business.',
      popular: true
    },
    {
      id: 2,
      category: 'general',
      question: 'How do I get started with PraktikaX?',
      answer: 'Getting started is easy! Simply create a free account, browse our course catalog, and enroll in the program that best fits your career goals. You can start with our free introductory courses or jump directly into specialized programs.',
      popular: true
    },
    {
      id: 3,
      category: 'courses',
      question: 'What types of courses do you offer?',
      answer: 'We offer a wide range of courses including: Programming & Software Development, Data Science & Analytics, AI & Machine Learning, Web Development, Cybersecurity, Product Management, Digital Marketing, and Business Analytics. Courses are available for beginners, intermediate learners, and advanced professionals.',
      popular: false
    },
    {
      id: 4,
      category: 'courses',
      question: 'Are the courses self-paced or instructor-led?',
      answer: 'We offer both self-paced and instructor-led courses. Self-paced courses allow you to learn at your own schedule, while instructor-led courses include live sessions, personalized feedback, and direct interaction with industry experts.',
      popular: false
    },
    {
      id: 5,
      category: 'pricing',
      question: 'How much do the courses cost?',
      answer: 'Course prices vary depending on the program and duration. We offer: Free introductory courses, Individual courses starting from $49, Course bundles with discounts, Monthly subscription plans, and Premium membership with unlimited access. Financial aid and payment plans are also available.',
      popular: true
    },
    {
      id: 6,
      category: 'pricing',
      question: 'Do you offer refunds?',
      answer: 'Yes, we offer a 30-day money-back guarantee for most courses. If you\'re not satisfied with your purchase within the first 30 days, you can request a full refund. Some specialized programs may have different refund policies.',
      popular: false
    },
    {
      id: 7,
      category: 'certification',
      question: 'Do I get a certificate upon completion?',
      answer: 'Yes, upon successful completion of any course or program, you\'ll receive a verified certificate that you can share on LinkedIn, add to your resume, and showcase to potential employers. Our certificates are recognized by industry partners.',
      popular: true
    },
    {
      id: 8,
      category: 'certification',
      question: 'Are your certificates industry-recognized?',
      answer: 'Absolutely! Our certificates are developed in collaboration with industry experts and are recognized by leading companies. We partner with tech giants, startups, and educational institutions to ensure our certifications hold real value in the job market.',
      popular: false
    },
    {
      id: 9,
      category: 'career',
      question: 'Do you provide job placement assistance?',
      answer: 'Yes, we offer comprehensive career support including: Resume building workshops, Interview preparation sessions, Portfolio development guidance, Networking opportunities with hiring partners, and Direct job referrals through our partner network.',
      popular: true
    },
    {
      id: 10,
      category: 'career',
      question: 'What is your job placement rate?',
      answer: 'Our job placement rate is 85% within 6 months of course completion. This varies by program and individual effort, but we provide extensive support to help you land your dream job. Many of our graduates report salary increases of 50-150%.',
      popular: false
    },
    {
      id: 11,
      category: 'technical',
      question: 'What are the technical requirements for online courses?',
      answer: 'For online courses, you\'ll need: A reliable internet connection, A modern web browser (Chrome, Firefox, Safari), A computer with at least 4GB RAM, For coding courses: a 64-bit operating system, and Basic computer literacy. Specific software requirements are provided for each course.',
      popular: false
    },
    {
      id: 12,
      category: 'technical',
      question: 'Can I access courses on mobile devices?',
      answer: 'Yes! Our platform is fully responsive and works on smartphones, tablets, and desktop computers. We also offer dedicated mobile apps for iOS and Android for offline learning and on-the-go access.',
      popular: false
    },
    {
      id: 13,
      category: 'support',
      question: 'How can I get help if I\'m stuck?',
      answer: 'We provide multiple support channels: 24/7 chat support, Email support with 24-hour response time, Community forums, Live Q&A sessions with instructors, and One-on-one mentoring sessions (for premium members).',
      popular: false
    },
    {
      id: 14,
      category: 'support',
      question: 'Do you offer mentorship programs?',
      answer: 'Yes, we offer personalized mentorship programs where you\'ll be paired with industry professionals who provide guidance, code reviews, career advice, and networking opportunities. Mentorship is available for premium members and as an add-on service.',
      popular: false
    },
    {
      id: 15,
      category: 'payment',
      question: 'What payment methods do you accept?',
      answer: 'We accept all major credit cards (Visa, MasterCard, American Express), Debit cards, PayPal, Bank transfers for enterprise clients, and Cryptocurrency payments (Bitcoin, Ethereum). All payments are processed securely through encrypted channels.',
      popular: false
    },
    {
      id: 16,
      category: 'payment',
      question: 'Do you offer payment plans?',
      answer: 'Yes, we offer flexible payment plans for courses over $200. You can choose from 3-month, 6-month, or 12-month payment plans with 0% interest. We also partner with financing companies for longer-term payment options.',
      popular: false
    }
  ];

  const categories = [
    { id: 'all', name: 'All Categories', icon: '📚' },
    { id: 'general', name: 'General', icon: '❓' },
    { id: 'courses', name: 'Courses', icon: '📖' },
    { id: 'pricing', name: 'Pricing', icon: '💰' },
    { id: 'certification', name: 'Certification', icon: '🏆' },
    { id: 'career', name: 'Career', icon: '🚀' },
    { id: 'technical', name: 'Technical', icon: '⚙️' },
    { id: 'support', name: 'Support', icon: '💬' },
    { id: 'payment', name: 'Payment', icon: '💳' }
  ];

  const filteredFAQs = faqData.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const popularFAQs = filteredFAQs.filter(faq => faq.popular);
  const regularFAQs = filteredFAQs.filter(faq => !faq.popular);

  const toggleExpanded = (id) => {
    setExpandedItems(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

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
      ".faq-item",
      { 
        y: 50, 
        opacity: 0, 
        scale: 0.95
      },
      { 
        y: 0, 
        opacity: 1, 
        scale: 1,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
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
              Frequently Asked Questions
            </motion.h1>
            <motion.p 
              className={`text-xl md:text-2xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} max-w-3xl mx-auto`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Find answers to common questions about PraktikaX courses, pricing, and career support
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
                placeholder="Search FAQs..."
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

      {/* Popular FAQs */}
      {popularFAQs.length > 0 && (
        <section className="py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <motion.h2 
              className={`text-3xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-gray-900'}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              Popular Questions
            </motion.h2>
            <div className="space-y-4">
              <AnimatePresence>
                {popularFAQs.map((faq, index) => (
                  <motion.div
                    key={faq.id}
                    className="faq-item"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className={`p-6 rounded-2xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                      <div className="flex items-start justify-between mb-2">
                        <span className="px-3 py-1 bg-gradient-to-r from-teal-500 to-orange-500 text-white rounded-full text-xs font-medium">
                          POPULAR
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
                          {faq.category.toUpperCase()}
                        </span>
                      </div>
                      
                      <motion.button
                        onClick={() => toggleExpanded(faq.id)}
                        className={`w-full text-left font-medium text-lg mb-2 ${darkMode ? 'text-white' : 'text-gray-900'} hover:text-teal-500 transition-colors`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {faq.question}
                        <motion.span
                          className="inline-block ml-2"
                          animate={{ rotate: expandedItems.has(faq.id) ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                        >
                          ▼
                        </motion.span>
                      </motion.button>
                      
                      <AnimatePresence>
                        {expandedItems.has(faq.id) && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} leading-relaxed`}>
                              {faq.answer}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </section>
      )}

      {/* All FAQs */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.h2 
            className={`text-3xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-gray-900'}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            All Questions
          </motion.h2>
          <div className="space-y-4">
            <AnimatePresence>
              {regularFAQs.map((faq, index) => (
                <motion.div
                  key={faq.id}
                  className="faq-item"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <div className={`p-6 rounded-2xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                    <div className="flex items-start justify-between mb-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
                        {faq.category.toUpperCase()}
                      </span>
                    </div>
                    
                    <motion.button
                      onClick={() => toggleExpanded(faq.id)}
                      className={`w-full text-left font-medium text-lg mb-2 ${darkMode ? 'text-white' : 'text-gray-900'} hover:text-teal-500 transition-colors`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      {faq.question}
                      <motion.span
                        className="inline-block ml-2"
                        animate={{ rotate: expandedItems.has(faq.id) ? 180 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        ▼
                      </motion.span>
                    </motion.button>
                    
                    <AnimatePresence>
                      {expandedItems.has(faq.id) && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="overflow-hidden"
                        >
                          <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} leading-relaxed`}>
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Still Have Questions Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`p-12 rounded-3xl ${darkMode ? 'bg-gradient-to-r from-gray-800 to-gray-700' : 'bg-gradient-to-r from-teal-50 to-orange-50'} border ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}
          >
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Still Have Questions?
            </h2>
            <p className={`text-xl mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Our support team is here to help you with any questions you might have
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-teal-500 to-orange-500 text-white rounded-xl font-medium hover:from-teal-600 hover:to-orange-600 transition-all"
                >
                  Contact Support
                </motion.button>
              </Link>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-8 py-4 rounded-xl font-medium transition-all ${darkMode ? 'bg-gray-700 text-white hover:bg-gray-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                Live Chat
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default FAQPage;
