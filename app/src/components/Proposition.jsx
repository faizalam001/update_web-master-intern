import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSpring as useReactSpring, animated } from '@react-spring/web';
import { useDarkMode } from '../shared/useDarkMode';

gsap.registerPlugin(ScrollTrigger);

export function Proposition() {
  const { darkMode } = useDarkMode();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sliderRef = useRef(null);
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 1, 0]);
  
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });
  
  const springProps = useReactSpring({
    transform: `translateX(-${currentIndex * 33.333}%)`,
    config: { tension: 300, friction: 30 }
  });

  const solutions = [
    {
      title: 'Industry Internships',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      link: '/solutions/industry-internships'
    },
    {
      title: 'Co-Hosted Programs',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      link: '/solutions/co-hosted-programs'
    },
    {
      title: 'Custom Training Programs',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      link: '/solutions/custom-training'
    },
    {
      title: 'Industrial Courses',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
      link: '/solutions/industrial-courses'
    },
    {
      title: 'Workshops & Masterclasses',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      link: '/solutions/workshops-masterclasses'
    },
    {
      title: 'Bootcamps & Career Tracks',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      link: '/solutions/bootcamps'
    },
    {
      title: 'Career Mentorship (1-to-1)',
      icon: (
        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      link: '/solutions/career-mentorship'
    }
  ];

  const totalSlides = solutions.length - 2;

  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        if (prev >= totalSlides) {
          return 0;
        }
        return prev + 1;
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [isHovered, totalSlides]);
  
  useEffect(() => {
    if (!sectionRef.current) return;
    
    // GSAP ScrollTrigger animations
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse"
      }
    });
    
    // Animate header
    tl.fromTo(
      ".proposition-header",
      { y: 100, opacity: 0, skewY: 3 },
      { y: 0, opacity: 1, skewY: 0, duration: 1, ease: "power3.out" }
    );
    
    // Animate cards with stagger
    tl.fromTo(
      cardsRef.current,
      { 
        y: 80, 
        opacity: 0, 
        rotationY: -45,
        scale: 0.8,
        transformPerspective: 1000
      },
      { 
        y: 0, 
        opacity: 1, 
        rotationY: 0,
        scale: 1,
        duration: 1.2,
        stagger: 0.15,
        ease: "back.out(1.7)",
        transformPerspective: 1000
      },
      "-=0.5"
    );
    
    // Animate dots
    tl.fromTo(
      ".nav-dots",
      { scale: 0, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.8, stagger: 0.1, ease: "back.out(1.7)" },
      "-=0.3"
    );
    
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);
  
  // Mouse tracking for 3D effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!sliderRef.current) return;
      const rect = sliderRef.current.getBoundingClientRect();
      setMousePosition({
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 20
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleDotClick = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section ref={sectionRef} className="py-20 md:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden bg-gradient-to-b from-white to-gray-50" style={{ perspective: '1000px' }}>
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, #00B8A9 0%, transparent 70%)', filter: 'blur(80px)' }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.05, 0.1, 0.05]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, #FF8C42 0%, transparent 70%)', filter: 'blur(80px)' }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.05, 0.1, 0.05]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
        
        {/* Floating particles */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-teal-400 to-orange-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.3
            }}
            animate={{
              y: [0, -50, 0],
              x: [0, 30, 0],
              opacity: [0, 0.5, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
          />
        ))}
      </div>

      <motion.div 
        style={{ y, opacity }}
        className="max-w-7xl mx-auto relative z-10"
      >
        {/* Header */}
        <motion.div 
          ref={ref}
          className="proposition-header text-center mb-12 md:mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="inline-flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 rounded-full mb-4 md:mb-6" 
            style={{ background: 'linear-gradient(135deg, rgba(0,184,169,0.1) 0%, rgba(255,140,66,0.1) 100%)', border: '1px solid rgba(0,184,169,0.2)' }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 30px rgba(0,184,169,0.2)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.svg 
              className="w-4 h-4 md:w-5 md:h-5" 
              style={{ color: '#00B8A9' }} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </motion.svg>
            <span className="font-semibold text-xs md:text-sm" style={{ color: '#00B8A9' }}>Our Solutions</span>
          </motion.div>
          <motion.h2 
            className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6" 
            style={{ color: darkMode ? '#34D399' : 'hsla(255, 20%, 37%, 60)' }}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Explore Our Programs
          </motion.h2>
          <motion.p 
            className="text-lg md:text-xl lg:text-2xl font-light max-w-3xl mx-auto" 
            style={{ color: darkMode ? '#6EE7B7' : '#2D2D2D' }}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Comprehensive learning solutions for every career stage
          </motion.p>
        </motion.div>

        {/* Slider Container */}
        <div 
          ref={sliderRef}
          className="relative"
          style={{
            transform: `rotateY(${mousePosition.x * 0.5}deg) rotateX(${-mousePosition.y * 0.5}deg)`,
            transformStyle: 'preserve-3d'
          }}
        >
          {/* Cards Wrapper */}
          <div 
            className="overflow-visible"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <animated.div 
              className="flex"
              style={springProps}
            >
              {solutions.map((solution, index) => (
                <motion.div
                  key={index}
                  ref={el => cardsRef.current[index] = el}
                  className="flex-shrink-0 px-3 md:px-4"
                  style={{ 
                    width: `${100 / Math.min(solutions.length, 3)}%`,
                    minWidth: '280px',
                    transformStyle: 'preserve-3d'
                  }}
                  whileHover={{ 
                    z: 50,
                    rotateY: 5,
                    rotateX: -5
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <Link
                    to={solution.link}
                    className="group block"
                  >
                    <motion.div 
                      className="relative bg-white rounded-3xl p-8 md:p-10 shadow-lg border-2 border-gray-100 h-full flex flex-col items-center justify-center text-center min-h-[300px]"
                      style={{ 
                        transformStyle: 'preserve-3d',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                      }}
                      whileHover={{ 
                        y: -20,
                        boxShadow: '0 40px 80px rgba(0,184,169,0.2)',
                        borderColor: '#00B8A9',
                        scale: 1.05
                      }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                    >
                      {/* Glow effect on hover */}
                      <motion.div 
                        className="absolute inset-0 rounded-3xl opacity-0" 
                        style={{ 
                          background: 'linear-gradient(135deg, rgba(0,184,169,0.1) 0%, rgba(255,140,66,0.1) 100%)',
                          filter: 'blur(20px)'
                        }}
                        whileHover={{ opacity: 1 }}
                        transition={{ duration: 0.4 }}
                      />
                      
                      <div className="relative z-10">
                        {/* Icon */}
                        <motion.div 
                          className="w-24 h-24 md:w-28 md:h-28 rounded-2xl mb-6 md:mb-8 flex items-center justify-center mx-auto"
                          style={{ 
                            background: 'linear-gradient(135deg, #00B8A9 0%, #1A4D4D 100%)',
                            color: '#FFFFFF',
                            boxShadow: '0 10px 30px rgba(0,184,169,0.3)'
                          }}
                          whileHover={{ 
                            scale: 1.2,
                            rotate: 360,
                            boxShadow: '0 20px 50px rgba(0,184,169,0.5)'
                          }}
                          transition={{ duration: 0.6 }}
                        >
                          {solution.icon}
                        </motion.div>
                        
                        {/* Title */}
                        <motion.h3 
                          className="text-2xl md:text-3xl font-bold mb-4 dark:text-gray-200" 
                          style={{ color: darkMode ? '#D1D5DB' : '#1A4D4D' }}
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.3 }}
                        >
                          {solution.title}
                        </motion.h3>
                        
                        {/* Arrow */}
                        <motion.div 
                          className="opacity-0"
                          whileHover={{ 
                            opacity: 1,
                            x: 10
                          }}
                          transition={{ duration: 0.3 }}
                        >
                          <svg className="w-6 h-6 mx-auto" style={{ color: '#FF8C42' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </motion.div>
                      </div>
                    </motion.div>
                  </Link>
                </motion.div>
              ))}
            </animated.div>
          </div>

          {/* Navigation Dots */}
          <motion.div 
            className="nav-dots flex justify-center gap-3 mt-10 md:mt-12"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <AnimatePresence>
              {Array.from({ length: totalSlides + 1 }).map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => handleDotClick(index)}
                  className="rounded-full"
                  style={{ 
                    backgroundColor: currentIndex === index ? '#00B8A9' : 'rgba(0,184,169,0.2)'
                  }}
                  animate={{
                    width: currentIndex === index ? 40 : 12,
                    height: 12,
                    scale: currentIndex === index ? 1.1 : 1
                  }}
                  whileHover={{ 
                    scale: 1.2,
                    backgroundColor: currentIndex === index ? '#00B8A9' : 'rgba(0,184,169,0.4)'
                  }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Auto-play indicator */}
        <motion.div 
          className="text-center mt-6 text-sm dark:text-gray-400" 
          style={{ color: darkMode ? '#9CA3AF' : '#2D2D2D', opacity: 0.6 }}
          animate={{ opacity: isHovered ? 1 : 0.6 }}
        >
          <motion.span
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {isHovered ? 'Paused' : 'Auto-playing'}
          </motion.span>
          {" • "}
          <motion.span
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Hover to {isHovered ? 'resume' : 'pause'}
          </motion.span>
        </motion.div>
      </motion.div>
    </section>
  );
}