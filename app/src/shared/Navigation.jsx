import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { FiMenu, FiX, FiChevronDown, FiSearch, FiUser, FiBell, FiSun, FiMoon } from "react-icons/fi";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useDarkMode } from "./useDarkMode";

gsap.registerPlugin(ScrollTrigger);

export function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdown, setDropdown] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { darkMode, toggleDarkMode } = useDarkMode();
  
  const navRef = useRef(null);
  const { scrollY } = useScroll();
  const navOpacity = useTransform(scrollY, [0, 100], [1, 0.95]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        ref={navRef}
        style={{ opacity: navOpacity }}
        className={`fixed top-0 w-full z-[9999] transition-all duration-500 ${scrolled ? (darkMode ? 'bg-gray-900/95 shadow-2xl border-b border-gray-700' : 'bg-white/95 shadow-2xl border-b border-gray-100') : (darkMode ? 'bg-gray-900/80 backdrop-blur-xl' : 'bg-white/80 backdrop-blur-xl')}`}
      >
        <motion.div
          className="absolute inset-0 opacity-10"
          style={{ background: 'linear-gradient(90deg, #00B8A9 0%, #FF8C42 100%)' }}
          animate={{
            background: [
              'linear-gradient(90deg, #00B8A9 0%, #FF8C42 100%)',
              'linear-gradient(90deg, #FF8C42 0%, #00B8A9 100%)',
              'linear-gradient(90deg, #00B8A9 0%, #FF8C42 100%)'
            ]
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Link to="/" className="text-3xl font-bold bg-gradient-to-r from-teal-600 to-orange-500 bg-clip-text text-transparent flex items-center gap-2">
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="w-8 h-8 bg-gradient-to-r from-teal-600 to-orange-500 rounded-lg flex items-center justify-center"
                >
                  <span className="text-white font-bold text-lg">P</span>
                </motion.div>
                PraktikaX
              </Link>
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {/* Search */}
              <motion.div whileHover={{ scale: 1.05 }}>
                <motion.button
                  onClick={() => setSearchOpen(!searchOpen)}
                  className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'} transition-colors`}
                  whileHover={{ scale: 1.1, rotate: 15 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <FiSearch className={`w-5 h-5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`} />
                </motion.button>
                <AnimatePresence>
                  {searchOpen && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8, y: -10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.8, y: -10 }}
                      className={`absolute top-full right-0 mt-2 w-64 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} rounded-xl shadow-2xl p-4`}
                    >
                      <input
                        type="text"
                        placeholder="Search..."
                        className={`w-full px-4 py-2 border-2 rounded-lg focus:outline-none transition-all ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'bg-white border-gray-200'}`}
                        autoFocus
                      />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
              
              {/* Solutions */}
              <motion.div whileHover={{ scale: 1.05 }}>
                <motion.button 
                  onMouseEnter={() => setDropdown('solutions')}
                  onMouseLeave={() => setDropdown(null)}
                  className={`text-gray-800 hover:text-teal-600 flex items-center gap-1 font-medium transition-colors ${darkMode ? 'text-gray-200' : ''}`}
                  whileTap={{ scale: 0.95 }}
                >
                  Solutions<FiChevronDown className="w-4 h-4" />
                </motion.button>
                <AnimatePresence>
                  {dropdown === 'solutions' && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      onMouseEnter={() => setDropdown('solutions')}
                      onMouseLeave={() => setDropdown(null)}
                      className={`absolute top-full left-0 mt-2 w-56 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} rounded-lg shadow-xl py-2`}
                    >
                      <Link to="/industry-internships" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-teal-600'} hover:text-white transition-colors`}>Industry Internships</Link>
                      <Link to="/co-hosted-programs" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-teal-600'} hover:text-white transition-colors`}>Co-Hosted Programs</Link>
                      <Link to="/custom-training" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-teal-600'} hover:text-white transition-colors`}>Custom Training</Link>
                      <Link to="/industrial-courses" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-teal-600'} hover:text-white transition-colors`}>Industrial Courses</Link>
                      <Link to="/workshops-masterclasses" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-teal-600'} hover:text-white transition-colors`}>Workshops</Link>
                      <Link to="/bootcamps" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-teal-600'} hover:text-white transition-colors`}>Bootcamps</Link>
                      <Link to="/career-mentorship" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-teal-600'} hover:text-white transition-colors`}>Career Mentorship</Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Who It's For */}
              <motion.div whileHover={{ scale: 1.05 }}>
                <motion.button 
                  onMouseEnter={() => setDropdown('who-its-for')}
                  onMouseLeave={() => setDropdown(null)}
                  className={`text-gray-800 hover:text-teal-600 flex items-center gap-1 font-medium transition-colors ${darkMode ? 'text-gray-200' : ''}`}
                  whileTap={{ scale: 0.95 }}
                >
                  Who It's For<FiChevronDown className="w-4 h-4" />
                </motion.button>
                <AnimatePresence>
                  {dropdown === 'who-its-for' && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      onMouseEnter={() => setDropdown('who-its-for')}
                      onMouseLeave={() => setDropdown(null)}
                      className={`absolute top-full left-0 mt-2 w-64 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} rounded-lg shadow-xl py-2 border`}
                    >
                      <Link to="/companies" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-teal-600'} hover:text-white transition-colors`}>Companies</Link>
                      <Link to="/educators" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-teal-600'} hover:text-white transition-colors`}>Educators</Link>
                      <Link to="/universities" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-teal-600'} hover:text-white transition-colors`}>Universities</Link>
                      <Link to="/governments" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-teal-600'} hover:text-white transition-colors`}>Governments</Link>
                      <Link to="/affiliates" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-teal-600'} hover:text-white transition-colors`}>Affiliates</Link>
                      <Link to="/interns" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-teal-600'} hover:text-white transition-colors`}>Students</Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Blog */}
              <motion.div whileHover={{ scale: 1.05 }}>
                <Link 
                  to="/blog"
                  className={`text-gray-800 hover:text-teal-600 font-medium transition-colors ${darkMode ? 'text-gray-200' : ''}`}
                  whileTap={{ scale: 0.95 }}
                >
                  Blog
                </Link>
              </motion.div>

              {/* About */}
              <motion.div whileHover={{ scale: 1.05 }}>
                <motion.button 
                  onMouseEnter={() => setDropdown('about')}
                  onMouseLeave={() => setDropdown(null)}
                  className={`text-gray-800 hover:text-teal-600 flex items-center gap-1 font-medium transition-colors ${darkMode ? 'text-gray-200' : ''}`}
                  whileTap={{ scale: 0.95 }}
                >
                  About<FiChevronDown className="w-4 h-4" />
                </motion.button>
                <AnimatePresence>
                  {dropdown === 'about' && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      onMouseEnter={() => setDropdown('about')}
                      onMouseLeave={() => setDropdown(null)}
                      className={`absolute top-full left-0 mt-2 w-56 ${darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-100'} rounded-lg shadow-xl py-2`}
                    >
                      <Link to="/our-mission" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-teal-600'} hover:text-white transition-colors`}>Our Mission</Link>
                      <Link to="/our-team" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-teal-600'} hover:text-white transition-colors`}>Our Team</Link>
                      <Link to="/join-us" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-teal-600'} hover:text-white transition-colors`}>Join Us</Link>
                      <Link to="/contact" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-teal-600'} hover:text-white transition-colors`}>Contact</Link>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Action Buttons */}
              <div className="flex items-center space-x-4">
                <motion.button whileHover={{ scale: 1.1, rotate: 15 }} whileTap={{ scale: 0.9 }}>
                  <FiBell className={`w-5 h-5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`} />
                </motion.button>
                <motion.button whileHover={{ scale: 1.1, rotate: 15 }} whileTap={{ scale: 0.9 }}>
                  <FiUser className={`w-5 h-5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`} />
                </motion.button>
                <motion.button 
                  onClick={toggleDarkMode}
                  whileHover={{ scale: 1.1, rotate: 180 }} 
                  whileTap={{ scale: 0.9 }}
                  className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'} transition-colors`}
                >
                  {darkMode ? <FiSun className={`w-5 h-5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`} /> : <FiMoon className={`w-5 h-5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`} />}
                </motion.button>
                <motion.button
                  className="px-6 py-2 rounded-lg font-medium text-white"
                  style={{ background: 'linear-gradient(135deg, #00B8A9 0%, #1A4D4D 100%)' }}
                  whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(0, 184, 169, 0.3)' }}
                  whileTap={{ scale: 0.95 }}
                >
                  Get Started
                </motion.button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex items-center gap-4 lg:hidden">
              <motion.button
                onClick={() => setMenuOpen(!menuOpen)}
                className={`p-2 rounded-lg ${darkMode ? 'hover:bg-gray-800' : 'hover:bg-gray-100'} transition-colors`}
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Toggle menu"
              >
                {menuOpen ? <FiX className={`w-6 h-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`} /> : <FiMenu className={`w-6 h-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`} />}
              </motion.button>
              <Link to="/login" className="text-white px-6 py-2 rounded-lg font-semibold bg-orange-500 hover:bg-orange-600 transition-colors">
                Login / Portal
              </Link>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9998] bg-black/50 lg:hidden"
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              className={`fixed left-0 top-0 h-full w-80 ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-2xl overflow-y-auto`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-orange-500 bg-clip-text text-transparent">PraktikaX</h2>
                  <button onClick={() => setMenuOpen(false)}>
                    <FiX className={`w-6 h-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`} />
                  </button>
                </div>
                <div className="space-y-2">
                  {/* Solutions Section */}
                  <div className="border-b border-gray-200 dark:border-gray-700 pb-2">
                    <h3 className={`text-sm font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-500'} mb-2`}>SOLUTIONS</h3>
                    <div className="space-y-1">
                      <Link to="/industry-internships" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm`}>Industry Internships</Link>
                      <Link to="/co-hosted-programs" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm`}>Co-Hosted Programs</Link>
                      <Link to="/custom-training" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm`}>Custom Training</Link>
                      <Link to="/industrial-courses" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm`}>Industrial Courses</Link>
                      <Link to="/workshops-masterclasses" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm`}>Workshops</Link>
                      <Link to="/bootcamps" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm`}>Bootcamps</Link>
                      <Link to="/career-mentorship" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm`}>Career Mentorship</Link>
                    </div>
                  </div>
                  
                  {/* Who It's For Section */}
                  <div className="border-b border-gray-200 dark:border-gray-700 pb-2">
                    <h3 className={`text-sm font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-500'} mb-2`}>WHO IT'S FOR</h3>
                    <div className="space-y-1">
                      <Link to="/companies" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm`}>Companies</Link>
                      <Link to="/educators" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm`}>Educators</Link>
                      <Link to="/universities" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm`}>Universities</Link>
                      <Link to="/governments" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm`}>Governments</Link>
                      <Link to="/affiliates" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm`}>Affiliates</Link>
                      <Link to="/interns" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm`}>Students</Link>
                    </div>
                  </div>
                  
                  {/* Main Pages */}
                  <div className="border-b border-gray-200 dark:border-gray-700 pb-2">
                    <h3 className={`text-sm font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-500'} mb-2`}>MAIN PAGES</h3>
                    <div className="space-y-1">
                      <Link to="/blog" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm font-medium`}>Blog</Link>
                    </div>
                  </div>
                  
                  {/* About Section */}
                  <div>
                    <h3 className={`text-sm font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-500'} mb-2`}>ABOUT</h3>
                    <div className="space-y-1">
                      <Link to="/our-mission" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm`}>Our Mission</Link>
                      <Link to="/our-team" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm`}>Our Team</Link>
                      <Link to="/success-stories" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm`}>Success Stories</Link>
                      <Link to="/events" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm`}>Events</Link>
                      <Link to="/resources" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm`}>Resources</Link>
                      <Link to="/faq" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm`}>FAQ</Link>
                      <Link to="/pricing" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm`}>Pricing</Link>
                      <Link to="/join-us" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm`}>Join Us</Link>
                      <Link to="/contact" className={`block px-4 py-2 ${darkMode ? 'text-gray-200 hover:bg-gray-700' : 'text-gray-800 hover:bg-gray-100'} rounded-lg text-sm`}>Contact</Link>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}