import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSpring as useReactSpring, animated } from '@react-spring/web';

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const [currentIndexValue, setCurrentIndexValue] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredCard, setHoveredCard] = useState(null);
  const carouselRef = useRef(null);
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
  
  const carouselProps = useReactSpring({
    transform: `translateX(-${currentIndexValue * 100}%)`,
    config: { tension: 120, friction: 14 }
  });

  const experiences = [
    {
      year: '2024',
      role: 'Senior Full Stack Developer',
      company: 'Tech Innovations Inc.',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=200&h=200&fit=crop',
      description: 'Led development of scalable web applications using React and Node.js, managing a team of 5 developers.',
      outcome: 'Promoted to Team Lead after 6 months'
    },
    {
      year: '2022-2023',
      role: 'Full Stack Developer',
      company: 'Digital Solutions Ltd.',
      image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=200&h=200&fit=crop',
      description: 'Developed and maintained multiple client projects, focusing on modern web technologies and best practices.',
      outcome: 'Increased client satisfaction by 45%'
    },
    {
      year: '2020-2022',
      role: 'Frontend Developer',
      company: 'Creative Agency Co.',
      image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=200&h=200&fit=crop',
      description: 'Created responsive and interactive user interfaces for various clients across different industries.',
      outcome: 'Delivered 20+ successful projects'
    },
    {
      year: '2019-2020',
      role: 'Junior Developer',
      company: 'StartUp Ventures',
      image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=200&h=200&fit=crop',
      description: 'Assisted in building MVP products and learning industry best practices in a fast-paced startup environment.',
      outcome: 'Secured full-time position within 3 months'
    },
    {
      year: '2018-2019',
      role: 'Web Development Intern',
      company: 'Digital Marketing Agency',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop',
      description: 'Learned fundamental web development skills and contributed to client website projects.',
      outcome: 'Built first 5 professional websites'
    },
    {
      year: '2017-2018',
      role: 'Freelance Designer',
      company: 'Self-Employed',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
      description: 'Created custom designs for small businesses and personal brands while learning to code.',
      outcome: 'Completed 15+ design projects'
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
      ".experience-header",
      { y: 100, opacity: 0, rotationX: -45 },
      { y: 0, opacity: 1, rotationX: 0, duration: 1.2, ease: "power3.out" }
    );
    
    // Animate carousel container
    tl.fromTo(
      ".experience-carousel",
      { y: 80, opacity: 0, scale: 0.9 },
      { y: 0, opacity: 1, scale: 1, duration: 1, ease: "power3.out" },
      "-=0.5"
    );
    
    // Animate cards with advanced stagger
    tl.fromTo(
      cardsRef.current,
      { 
        y: 60, 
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
        duration: 0.8,
        stagger: 0.1,
        ease: "back.out(1.7)",
        transformPerspective: 1000
      },
      "-=0.3"
    );
    
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);
  
  // Mouse tracking for 3D effects
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!carouselRef.current) return;
      const rect = carouselRef.current.getBoundingClientRect();
      setMousePosition({
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 20
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const totalSlides = experiences.length;
  
  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setCurrentIndexValue((prev) =>
        prev === totalSlides - 1 ? 0 : prev + 1
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [totalSlides, isPaused]);

  return (
    <section
      ref={sectionRef}
      id="experiences"
      className="py-24 relative overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #FFFFFF 0%, rgba(0, 184, 169, 0.05) 100%)',
        perspective: '1000px'
      }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full opacity-10" 
          style={{ background: 'radial-gradient(circle, #00B8A9 0%, transparent 70%)', filter: 'blur(80px)' }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.15, 0.1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full opacity-10" 
          style={{ background: 'radial-gradient(circle, #FF8C42 0%, transparent 70%)', filter: 'blur(80px)' }}
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.1, 0.15, 0.1]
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
            className="absolute w-1 h-1 bg-gradient-to-r from-teal-400 to-orange-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: 0.3
            }}
            animate={{
              y: [0, -50, 0],
              x: [0, 25, 0],
              opacity: [0, 0.6, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: 4 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 4
            }}
          />
        ))}
      </div>

      <motion.div 
        style={{ y, opacity }}
        className="items-center text-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10"
      >
        <motion.div 
          ref={ref}
          className="experience-header inline-flex items-center gap-2 px-6 py-3 rounded-full mb-6"
          style={{
            background:
              'linear-gradient(135deg, rgba(0,184,169,0.1) 0%, rgba(255,140,66,0.1) 100%)',
            border: '1px solid rgba(0,184,169,0.2)'
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          whileHover={{ 
            scale: 1.05,
            boxShadow: "0 10px 30px rgba(0,184,169,0.2)"
          }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            style={{ color: '#00B8A9' }}
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 6V5a2 2 0 012-2h2a2 2 0 012 2v1"
            />
            <rect
              x="3"
              y="6"
              width="18"
              height="13"
              rx="2"
              ry="2"
              strokeWidth={2}
            />
            <circle cx="8" cy="12" r="1.5" />
            <circle cx="12" cy="12" r="1.5" />
            <circle cx="16" cy="12" r="1.5" />
          </motion.svg>

          <span
            className="font-semibold text-sm"
            style={{ color: '#00B8A9' }}
          >
            Experience Journey
          </span>
        </motion.div>

        <motion.h2
          className="text-4xl font-bold text-center mb-16"
          style={{ color: '#1A4D4D' }}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Professional Experience Journey
        </motion.h2>

        <div 
          ref={carouselRef}
          className="experience-carousel overflow-visible relative"
          style={{
            transform: `rotateY(${mousePosition.x * 0.05}deg) rotateX(${-mousePosition.y * 0.05}deg)`,
            transformStyle: 'preserve-3d'
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <animated.div
            className="flex"
            style={carouselProps}
          >
            {experiences.map((experience, index) => {
              const isCurrent = index === currentIndexValue;
              const isHovered = hoveredCard === index;
              
              return (
                <motion.div
                  key={index}
                  ref={el => cardsRef.current[index] = el}
                  className="w-full shrink-0 px-4 sm:px-6 lg:px-8"
                  style={{ transformStyle: 'preserve-3d' }}
                  whileHover={{ 
                    scale: 1.02,
                    z: 50,
                    rotateY: 5,
                    rotateX: -5
                  }}
                  transition={{ duration: 0.4 }}
                  onMouseEnter={() => setHoveredCard(index)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  <motion.div
                    className="group max-w-3xl mx-auto p-10 rounded-3xl relative overflow-hidden"
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid rgba(0, 184, 169, 0.2)',
                      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
                    }}
                    whileHover={{ 
                      y: -20,
                      boxShadow: '0 40px 80px rgba(0, 184, 169, 0.2)',
                      borderColor: '#00B8A9'
                    }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  >
                    {/* Glow effect on hover */}
                    <motion.div 
                      className="absolute inset-0 opacity-0" 
                      style={{ 
                        background: 'linear-gradient(135deg, rgba(0,184,169,0.1) 0%, transparent 100%)',
                        filter: 'blur(20px)'
                      }}
                      animate={{ opacity: isHovered ? 1 : 0 }}
                      transition={{ duration: 0.4 }}
                    />
                    
                    <div className="relative flex items-start gap-6 mb-6">
                      <motion.img
                        src={experience.image}
                        alt={experience.role}
                        className="w-24 h-24 rounded-2xl object-cover shadow-lg"
                        whileHover={{ 
                          scale: 1.1,
                          rotate: 5,
                          boxShadow: '0 20px 40px rgba(0, 184, 169, 0.3)'
                        }}
                        transition={{ duration: 0.4 }}
                      />
                      <div>
                        <motion.span
                          className="inline-block px-3 py-1 mb-2 text-xs font-bold rounded-full"
                          style={{
                            backgroundColor: 'rgba(0, 184, 169, 0.15)',
                            color: '#00B8A9'
                          }}
                          whileHover={{ scale: 1.05 }}
                          transition={{ duration: 0.3 }}
                        >
                          {experience.year}
                        </motion.span>
                        <motion.h3 
                          className="text-2xl font-bold text-[#1A4D4D]"
                          whileHover={{ scale: 1.02 }}
                          transition={{ duration: 0.3 }}
                        >
                          {experience.role}
                        </motion.h3>
                        <motion.p 
                          className="text-sm text-[#2D2D2D]"
                          whileHover={{ scale: 1.01 }}
                          transition={{ duration: 0.3 }}
                        >
                          {experience.company}
                        </motion.p>
                      </div>
                    </div>

                    <motion.p 
                      className="text-lg mb-4 text-[#2D2D2D]"
                      whileHover={{ scale: 1.01 }}
                      transition={{ duration: 0.3 }}
                    >
                      {experience.description}
                    </motion.p>

                    <motion.div 
                      className="font-semibold text-[#00B8A9] flex items-center gap-2"
                      whileHover={{ x: 10 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span>{experience.outcome}</span>
                      <motion.svg 
                        className="w-4 h-4" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                        animate={{ x: isHovered ? 5 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </motion.svg>
                    </motion.div>
                  </motion.div>
                </motion.div>
              );
            })}
          </animated.div>
        </div>
        
        {/* Navigation dots */}
        <div className="flex justify-center gap-3 mt-8">
          {experiences.map((_, index) => (
            <motion.button
              key={index}
              onClick={() => setCurrentIndexValue(index)}
              className="w-3 h-3 rounded-full"
              style={{ 
                backgroundColor: index === currentIndexValue ? '#00B8A9' : 'rgba(0,184,169,0.2)'
              }}
              animate={{
                scale: index === currentIndexValue ? 1.5 : 1,
                width: index === currentIndexValue ? 12 : 12
              }}
              whileHover={{ 
                scale: 1.3,
                backgroundColor: '#00B8A9'
              }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.3 }}
            />
          ))}
        </div>
        
        {/* Auto-play indicator */}
        <motion.div 
          className="text-center mt-4 text-sm" 
          style={{ color: '#00B8A9', opacity: 0.7 }}
          animate={{ opacity: isPaused ? 1 : 0.7 }}
        >
          <motion.span
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {isPaused ? 'Paused' : 'Auto-playing'}
          </motion.span>
          {" • "}
          <motion.span
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            Hover to {isPaused ? 'resume' : 'pause'}
          </motion.span>
        </motion.div>
      </motion.div>
    </section>
  );
}
