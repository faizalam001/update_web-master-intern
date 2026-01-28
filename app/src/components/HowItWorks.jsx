import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSpring as useReactSpring, animated } from '@react-spring/web';

gsap.registerPlugin(ScrollTrigger);

export function HowItWorks() {
  const [visibleCards, setVisibleCards] = useState(new Set());
  const [lineHeight, setLineHeight] = useState(0);
  const [activeStep, setActiveStep] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRefs = useRef([]);
  const containerRef = useRef(null);
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const timelineProps = useReactSpring({
    height: `${lineHeight}%`,
    config: { tension: 120, friction: 14 }
  });

  const steps = [
    {
      number: '01',
      title: 'Partner or Apply',
      description: 'Sign up as Partner, company, or educator. Complete your profile with your goals, skills, and interests to get matched with the perfect opportunities.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
      side: 'left'
    },
    {
      number: '02',
      title: 'Learn by Doing (Real Projects)',
      description: 'Explore thousands of internship opportunities across 60+ countries. Our platform matches you with positions that align with your career goals and interests.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      ),
      side: 'right'
    },
    {
      number: '03',
      title: 'Deliver & Advance',
      description: 'Get onboarded with your host company and begin working on real projects. Receive guidance from industry mentors and develop valuable professional skills.',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      side: 'left'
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
      ".how-it-works-header",
      { y: 100, opacity: 0, rotationX: -45 },
      { y: 0, opacity: 1, rotationX: 0, duration: 1.2, ease: "power3.out" }
    );

    // Animate timeline line
    tl.fromTo(
      ".timeline-line",
      { scaleY: 0, transformOrigin: "top" },
      { scaleY: 1, duration: 1.5, ease: "power2.inOut" },
      "-=0.5"
    );

    // Animate cards with advanced stagger
    tl.fromTo(
      cardRefs.current,
      { 
        y: 100, 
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
        stagger: 0.3,
        ease: "back.out(1.7)",
        transformPerspective: 1000
      },
      "-=1"
    );

    // Animate step circles
    tl.fromTo(
      ".step-circle",
      { scale: 0, rotation: -180 },
      { scale: 1, rotation: 0, duration: 0.8, stagger: 0.2, ease: "back.out(1.7)" },
      "-=0.5"
    );

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Mouse tracking for 3D effects
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePosition({
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 30,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 30
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section ref={sectionRef} id="how-it-works" className="relative py-16 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden" style={{ background: 'linear-gradient(135deg, #1A4D4D 0%, #0A2A2A 100%)', perspective: '1000px' }}>
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-0 right-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] rounded-full opacity-20" 
          style={{ background: 'radial-gradient(circle, #00B8A9 0%, transparent 70%)', filter: 'blur(100px)' }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.3, 0.2]
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-0 left-0 w-[400px] md:w-[600px] h-[400px] md:h-[600px] rounded-full opacity-20" 
          style={{ background: 'radial-gradient(circle, #FF8C42 0%, transparent 70%)', filter: 'blur(100px)' }}
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.2, 0.3, 0.2]
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3
          }}
        />

        {/* Floating particles */}
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5
            }}
            animate={{
              y: [0, -80, 0],
              x: [0, 40, 0],
              opacity: [0, 0.8, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: 6 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 6
            }}
          />
        ))}
      </div>

      <motion.div 
        style={{ y, opacity }}
        className="max-w-7xl mx-auto relative z-10"
      >
        <motion.div 
          ref={ref}
          className="how-it-works-header text-center mb-12 md:mb-20"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="inline-flex items-center gap-2 px-4 md:px-6 py-2 md:py-3 rounded-full mb-4 md:mb-6 backdrop-blur-xl" 
            style={{ background: 'rgba(255, 255, 255, 0.1)', border: '1px solid rgba(255, 255, 255, 0.2)' }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 30px rgba(255, 255, 255, 0.2)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.svg 
              className="w-4 h-4 md:w-5 md:h-5 text-white" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
            </motion.svg>
            <span className="font-semibold text-xs md:text-sm text-white">Simple Process</span>
          </motion.div>
          <motion.h2 
            className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 text-white px-4" 
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            How It Works
          </motion.h2>
          <motion.p 
            className="text-lg md:text-xl lg:text-2xl font-light max-w-2xl mx-auto text-white/80 px-4" 
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Get started in four simple steps
          </motion.p>
        </motion.div>

        <div 
          ref={containerRef}
          className="relative"
          style={{
            transform: `rotateY(${mousePosition.x * 0.1}deg) rotateX(${-mousePosition.y * 0.1}deg)`,
            transformStyle: 'preserve-3d'
          }}
        >
          {/* Center Progress Line - Only on Desktop */}
          <div 
            className="timeline-line absolute left-1/2 transform -translate-x-1/2 w-1 bg-white/20 hidden lg:block"
            style={{ height: '100%', top: 0, transformOrigin: 'top' }}
          >
            <animated.div 
              className="w-full"
              style={{ 
                ...timelineProps,
                background: 'linear-gradient(180deg, #00B8A9 0%, #FF8C42 100%)'
              }}
            />
          </div>

          {/* Timeline Steps */}
          <div className="space-y-12 md:space-y-20 lg:space-y-32">
            {steps.map((step, index) => {
              const isVisible = visibleCards.has(index);
              const isActive = activeStep === index;

              return (
                <motion.div 
                  key={index} 
                  className="relative lg:min-h-[300px] flex items-center justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  {/* Card - Responsive positioning */}
                  <motion.div
                    ref={(el) => (cardRefs.current[index] = el)}
                    className={`
                      w-full lg:w-5/12

                      /* Mobile: slide from left/right */
                      lg:absolute
                      ${step.side === 'left' ? 'lg:right-1/2 lg:pr-8' : 'lg:left-1/2 lg:pl-8'}
                    `}
                    style={{ transformStyle: 'preserve-3d' }}
                    whileHover={{ 
                      z: 50,
                      rotateY: step.side === 'left' ? -5 : 5,
                      rotateX: -5
                    }}
                    transition={{ duration: 0.4 }}
                  >
                    <motion.div 
                      className="group bg-white/10 backdrop-blur-xl p-6 md:p-8 rounded-2xl md:rounded-3xl h-full" 
                      style={{ 
                        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.2)',
                        border: '1px solid rgba(255, 255, 255, 0.1)'
                      }}
                      whileHover={{ 
                        y: -10,
                        backgroundColor: 'rgba(255, 255, 255, 0.15)',
                        borderColor: 'rgba(255, 255, 255, 0.2)',
                        boxShadow: '0 40px 80px rgba(0, 0, 0, 0.3)'
                      }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                    >
                      {/* Glow effect on hover */}
                      <motion.div 
                        className="absolute inset-0 rounded-2xl md:rounded-3xl opacity-0" 
                        style={{ 
                          background: `linear-gradient(135deg, ${index % 2 === 0 ? 'rgba(0,184,169,0.1)' : 'rgba(255,140,66,0.1)'} 0%, transparent 100%)`,
                          filter: 'blur(20px)'
                        }}
                        whileHover={{ opacity: 1 }}
                        transition={{ duration: 0.4 }}
                      />

                      <div className="relative z-10">
                        {/* Step number circle */}
                        <motion.div 
                          className="relative inline-flex items-center justify-center mb-6 md:mb-8"
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.3 }}
                        >
                          <motion.div 
                            className="absolute inset-0 rounded-full blur-xl opacity-50" 
                            style={{ backgroundColor: index % 2 === 0 ? '#00B8A9' : '#FF8C42' }}
                            animate={{
                              scale: isActive ? [1, 1.2, 1] : 1,
                              opacity: isActive ? [0.5, 0.8, 0.5] : 0.5
                            }}
                            transition={{ duration: 2, repeat: isActive ? Infinity : 0 }}
                          />
                          <motion.div 
                            className="relative w-16 h-16 md:w-20 md:h-20 rounded-xl md:rounded-2xl flex items-center justify-center" 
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
                            <span className="text-white scale-90 md:scale-100">{step.icon}</span>
                          </motion.div>
                        </motion.div>

                        <motion.div 
                          className="text-xs md:text-sm font-bold mb-2 md:mb-3" 
                          style={{ color: index % 2 === 0 ? '#00B8A9' : '#FF8C42' }}
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.3 }}
                        >
                          Step {step.number}
                        </motion.div>

                        <motion.h3 
                          className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white"
                          whileHover={{ scale: 1.02 }}
                          transition={{ duration: 0.3 }}
                        >
                          {step.title}
                        </motion.h3>
                        <motion.p 
                          className="leading-relaxed text-sm md:text-base text-white/70"
                          whileHover={{ scale: 1.01 }}
                          transition={{ duration: 0.3 }}
                        >
                          {step.description}
                        </motion.p>
                      </div>
                    </motion.div>
                  </motion.div>

                  {/* Center Circle - Only on Desktop */}
                  <div className="hidden lg:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <motion.div
                      className="step-circle w-6 h-6 rounded-full border-4"
                      style={{ 
                        background: `linear-gradient(135deg, ${index % 2 === 0 ? '#00B8A9' : '#FF8C42'} 0%, ${index % 2 === 0 ? '#1A4D4D' : '#FF6B2B'} 100%)`,
                        borderColor: '#0A2A2A'
                      }}
                      animate={{
                        scale: isActive ? [1, 1.3, 1] : 1,
                        rotate: isActive ? [0, 360] : 0
                      }}
                      transition={{ 
                        duration: isActive ? 2 : 0.5,
                        repeat: isActive ? Infinity : 0
                      }}
                      whileHover={{ 
                        scale: 1.5,
                        boxShadow: `0 0 30px ${index % 2 === 0 ? '#00B8A9' : '#FF8C42'}`
                      }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
}