import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSpring as useReactSpring, animated } from '@react-spring/web';
import { Users, BookOpen, UserCheck, Briefcase, Calendar } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const Benefits = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const scrollRef = useRef(null);
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });
  
  const scrollProps = useReactSpring({
    transform: isPaused ? 'translateX(0px)' : 'translateX(-1000px)',
    config: { tension: 120, friction: 14 }
  });

  const cards = [
    {
      id: 1,
      title: 'Workshops & Masterclasses',
      icon: BookOpen,
      description: 'Learn from industry experts',
      link: '/community/workshops'
    },
    {
      id: 2,
      title: 'Career Mentorship (1-to-1)',
      icon: Users,
      description: 'Personalized guidance for your journey',
      link: '/community/mentorship'
    },
    {
      id: 3,
      title: 'Volunteer as an Expert',
      icon: UserCheck,
      description: 'Share your knowledge and give back',
      link: '/community/volunteer'
    },
    {
      id: 4,
      title: 'Hiring Initiatives',
      icon: Briefcase,
      description: 'Connect with top opportunities',
      link: '/community/hiring'
    },
    {
      id: 5,
      title: 'Educational & Career Events',
      icon: Calendar,
      description: 'Network and grow together',
      link: '/community/events'
    }
  ];

  useEffect(() => {
    if (!sectionRef.current) return;
    
    // GSAP Timeline for advanced animations
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
        end: "bottom 30%",
        toggleActions: "play none none reverse"
      }
    });
    
    // Animate header
    tl.fromTo(
      ".benefits-header",
      { y: 100, opacity: 0, rotationX: -45 },
      { y: 0, opacity: 1, rotationX: 0, duration: 1.2, ease: "power3.out" }
    );
    
    // Animate cards with advanced stagger
    tl.fromTo(
      cardsRef.current,
      { 
        y: 80, 
        opacity: 0, 
        rotationY: -30,
        scale: 0.8,
        transformPerspective: 1000
      },
      { 
        y: 0, 
        opacity: 1, 
        rotationY: 0,
        scale: 1,
        duration: 1,
        stagger: 0.15,
        ease: "back.out(1.7)",
        transformPerspective: 1000
      },
      "-=0.5"
    );
    
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);
  
  // Mouse tracking for 3D effects
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!scrollRef.current) return;
      const rect = scrollRef.current.getBoundingClientRect();
      setMousePosition({
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 20
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Duplicate cards for seamless loop
  const duplicatedCards = [...cards, ...cards];
  
  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer || isPaused) return;

    let animationFrame;
    let scrollPosition = 0;
    const scrollSpeed = 0.5; // pixels per frame

    const animate = () => {
      scrollPosition += scrollSpeed;
      
      // Reset when we've scrolled through one set of cards
      if (scrollPosition >= scrollContainer.scrollWidth / 2) {
        scrollPosition = 0;
      }
      
      scrollContainer.scrollLeft = scrollPosition;
      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [isPaused]);

  const handleCardClick = (link) => {
    console.log(`Navigating to: ${link}`);
    // In a real app: window.location.href = link; or use router
  };

  return (
    <section ref={sectionRef} className="w-full py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden" style={{ background: 'linear-gradient(180deg, #FFFFFF 0%, rgba(0,184,169,0.05) 50%, #FFFFFF 100%)', perspective: '1000px' }}>
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-10" 
          style={{ background: 'radial-gradient(circle, #00B8A9 0%, transparent 70%)', filter: 'blur(80px)' }}
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.1, 0.15, 0.1]
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full opacity-10" 
          style={{ background: 'radial-gradient(circle, #FF8C42 0%, transparent 70%)', filter: 'blur(80px)' }}
          animate={{
            scale: [1.4, 1, 1.4],
            opacity: [0.1, 0.15, 0.1]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
        
        {/* Floating particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-teal-400 to-orange-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.3
            }}
            animate={{
              y: [0, -60, 0],
              x: [0, 30, 0],
              opacity: [0, 0.6, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: 5 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
          />
        ))}
      </div>

      <motion.div 
        style={{ y, opacity }}
        className="max-w-7xl mx-auto mb-20 relative z-10"
      >
        <motion.div 
          ref={ref}
          className="benefits-header text-center"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-6" 
            style={{ background: 'linear-gradient(135deg, rgba(0,184,169,0.1) 0%, rgba(255,140,66,0.1) 100%)', border: '1px solid rgba(0,184,169,0.2)' }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 30px rgba(0,184,169,0.2)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.svg 
              className="w-5 h-5" 
              style={{ color: '#00B8A9' }} 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </motion.svg>
            <span className="font-semibold text-sm" style={{ color: '#00B8A9' }}>Ecosystem View</span>
          </motion.div>
          <motion.h2 
            className="text-4xl md:text-6xl font-bold mb-6" 
            style={{ color: '#1A4D4D' }}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Community & Growth
          </motion.h2>
          <motion.p 
            className="text-xl md:text-2xl font-light max-w-3xl mx-auto" 
            style={{ color: '#2D2D2D' }}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Explore our ecosystem of learning and opportunities
          </motion.p>
        </motion.div>
      </motion.div>

      <div 
        ref={scrollRef}
        className="relative overflow-hidden"
        style={{
          transform: `rotateY(${mousePosition.x * 0.05}deg) rotateX(${-mousePosition.y * 0.05}deg)`,
          transformStyle: 'preserve-3d'
        }}
      >
        {/* Gradient overlays for fade effect */}
        <motion.div 
          className="absolute left-0 top-0 bottom-0 w-12 sm:w-16 md:w-24 z-10 pointer-events-none" 
          style={{ background: 'linear-gradient(to right, #FFFFFF, transparent)' }}
          animate={{ opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.div 
          className="absolute right-0 top-0 bottom-0 w-12 sm:w-16 md:w-24 z-10 pointer-events-none" 
          style={{ background: 'linear-gradient(to left, #FFFFFF, transparent)' }}
          animate={{ opacity: [0.8, 1, 0.8] }}
          transition={{ duration: 3, repeat: Infinity, delay: 1.5 }}
        />
        
        <div 
          className="flex gap-6 overflow-x-hidden py-4"
          style={{ scrollBehavior: 'auto' }}
        >
          {duplicatedCards.map((card, index) => {
            const Icon = card.icon;
            const isHovered = hoveredCard === card.id;
            
            return (
              <motion.div
                key={`${card.id}-${index}`}
                ref={el => cardsRef.current[index] = el}
                className="group flex-shrink-0 w-72 sm:w-80 md:w-80 bg-white rounded-3xl cursor-pointer overflow-hidden"
                style={{ 
                  transformStyle: 'preserve-3d',
                  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
                  border: '1px solid rgba(0, 184, 169, 0.1)'
                }}
                whileHover={{ 
                  y: -20,
                  rotateY: 5,
                  rotateX: -5,
                  boxShadow: '0 40px 80px rgba(0, 184, 169, 0.2)',
                  borderColor: '#00B8A9'
                }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                onMouseEnter={() => {
                  setIsPaused(true);
                  setHoveredCard(card.id);
                }}
                onMouseLeave={() => {
                  setIsPaused(false);
                  setHoveredCard(null);
                }}
                onClick={() => handleCardClick(card.link)}
              >
                {/* Glow effect on hover */}
                <motion.div 
                  className="absolute inset-0 opacity-0" 
                  style={{ 
                    background: `linear-gradient(135deg, ${index % 2 === 0 ? 'rgba(0,184,169,0.1)' : 'rgba(255,140,66,0.1)'} 0%, transparent 100%)`,
                    filter: 'blur(20px)'
                  }}
                  animate={{ opacity: isHovered ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                />
                
                <div className="p-6 sm:p-8 relative flex flex-col h-full">
                  <motion.div 
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center mb-4" 
                    style={{ 
                      background: `linear-gradient(135deg, ${index % 2 === 0 ? '#00B8A9' : '#FF8C42'} 0%, ${index % 2 === 0 ? '#1A4D4D' : '#FF6B2B'} 100%)` 
                    }}
                    whileHover={{ 
                      scale: 1.2,
                      rotate: 360,
                      boxShadow: `0 20px 50px ${index % 2 === 0 ? 'rgba(0,184,169,0.5)' : 'rgba(255,140,66,0.5)'}`
                    }}
                    transition={{ duration: 0.6 }}
                  >
                    <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
                  </motion.div>
                  
                  <motion.h3 
                    className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4" 
                    style={{ color: '#1A4D4D' }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    {card.title}
                  </motion.h3>
                  
                  <motion.p 
                    className="mb-4 sm:mb-6 leading-relaxed text-sm sm:text-base flex-grow" 
                    style={{ color: '#2D2D2D', opacity: 0.9 }}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.3 }}
                  >
                    {card.description}
                  </motion.p>
                  
                  <motion.div 
                    className="mt-auto flex items-center text-sm font-medium" 
                    style={{ color: index % 2 === 0 ? '#00B8A9' : '#FF8C42' }}
                    whileHover={{ x: 10 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span>Learn more</span>
                    <motion.svg 
                      className="w-4 h-4 ml-1" 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                      animate={{ x: isHovered ? 5 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </motion.svg>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      <motion.div 
        className="text-center mt-6 sm:mt-8 text-xs sm:text-sm font-medium px-4" 
        style={{ color: '#00B8A9' }}
        animate={{ opacity: isPaused ? 1 : 0.6 }}
      >
        <motion.span
          animate={{ scale: isPaused ? [1, 1.05, 1] : 1 }}
          transition={{ duration: 1, repeat: isPaused ? Infinity : 0 }}
        >
          {isPaused ? 'Scrolling paused' : 'Hover over any card to pause scrolling'}
        </motion.span>
      </motion.div>
    </section>
  );
};