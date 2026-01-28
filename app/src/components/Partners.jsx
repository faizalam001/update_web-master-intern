import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSpring as useReactSpring, animated } from '@react-spring/web';

gsap.registerPlugin(ScrollTrigger);

const partners = [
  "/tech1.webp",
  "/tech2.webp",
  "/tech3.webp",
  "/tech4.webp",
  "/tech5.webp",
  "/tech6.webp",
  "/tech7.webp",
  "/tech8.webp",
  "/tech9.webp",
  "/tech10.webp",
];

const Partners = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [hoveredLogo, setHoveredLogo] = useState(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);
  const logosRef = useRef([]);
  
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
  
  const scrollProps = useReactSpring({
    transform: isPaused ? 'translateX(0px)' : 'translateX(-1000px)',
    config: { tension: 120, friction: 14 }
  });
  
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
      ".partners-header",
      { y: 100, opacity: 0, rotationX: -45 },
      { y: 0, opacity: 1, rotationX: 0, duration: 1.2, ease: "power3.out" }
    );
    
    // Animate logos with advanced stagger
    tl.fromTo(
      logosRef.current,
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
      "-=0.5"
    );
    
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);
  
  // Mouse tracking for 3D effects
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      setMousePosition({
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 20,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 20
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  return (
    <section 
      ref={sectionRef}
      className="overflow-hidden bg-white py-10 relative"
      style={{ perspective: '1000px' }}
    >
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-0 right-0 w-[300px] h-[300px] rounded-full opacity-10" 
          style={{ background: 'radial-gradient(circle, #00B8A9 0%, transparent 70%)', filter: 'blur(60px)' }}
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
          className="absolute bottom-0 left-0 w-[300px] h-[300px] rounded-full opacity-10" 
          style={{ background: 'radial-gradient(circle, #FF8C42 0%, transparent 70%)', filter: 'blur(60px)' }}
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
              y: [0, -40, 0],
              x: [0, 20, 0],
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
        className="relative z-10"
      >
        <motion.div 
          ref={ref}
          className="partners-header text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.div 
            className="inline-block px-6 py-3 rounded-full text-sm font-bold mb-6 backdrop-blur-sm" 
            style={{ backgroundColor: 'rgba(0,184,169,0.15)', color: '#00B8A9', border: '2px solid rgba(0,184,169,0.3)' }}
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 30px rgba(0,184,169,0.2)"
            }}
            whileTap={{ scale: 0.95 }}
          >
            Our Partner's
          </motion.div>
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-6" 
            style={{ color: '#1A4D4D' }}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Collaborate With Us
          </motion.h2>
          <motion.p 
            className="text-xl md:text-2xl font-light" 
            style={{ color: '#2D2D2D' }}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Connecting you with trusted industry leaders to grow, innovate, and succeed together.
          </motion.p>
        </motion.div>
        <div 
          className="relative"
          style={{
            transform: `rotateY(${mousePosition.x * 0.05}deg) rotateX(${-mousePosition.y * 0.05}deg)`,
            transformStyle: 'preserve-3d'
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <animated.div 
            className="flex w-[200%]"
            style={scrollProps}
          >
            {[...partners, ...partners].map((logo, idx) => {
              const isHovered = hoveredLogo === idx;
              
              return (
                <motion.div 
                  key={idx}
                  ref={el => logosRef.current[idx] = el}
                  className="flex-shrink-0 px-8"
                  style={{ transformStyle: 'preserve-3d' }}
                  whileHover={{ 
                    scale: 1.2,
                    y: -20,
                    rotateY: 15,
                    rotateX: -15,
                    z: 50
                  }}
                  transition={{ duration: 0.4 }}
                  onMouseEnter={() => setHoveredLogo(idx)}
                  onMouseLeave={() => setHoveredLogo(null)}
                >
                  <motion.div
                    className="relative"
                    whileHover={{ 
                      boxShadow: '0 20px 40px rgba(0, 184, 169, 0.3)',
                      backgroundColor: 'rgba(0, 184, 169, 0.05)'
                    }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.img
                      src={logo}
                      alt={`Partner ${idx}`}
                      className="h-16 md:h-20 object-contain"
                      style={{ opacity: isHovered ? 1 : 0.6 }}
                      whileHover={{ 
                        scale: 1.1,
                        rotate: 5,
                        filter: 'drop-shadow(0 10px 20px rgba(0, 184, 169, 0.3))'
                      }}
                      transition={{ duration: 0.4 }}
                    />
                    {/* Glow effect on hover */}
                    <motion.div 
                      className="absolute inset-0 rounded-lg" 
                      style={{ 
                        background: 'linear-gradient(135deg, rgba(0,184,169,0.1) 0%, transparent 100%)',
                        filter: 'blur(10px)',
                        opacity: 0
                      }}
                      animate={{ opacity: isHovered ? 1 : 0 }}
                      transition={{ duration: 0.4 }}
                    />
                  </motion.div>
                </motion.div>
              );
            })}
          </animated.div>
        </div>
        
        {/* Auto-play indicator */}
        <motion.div 
          className="text-center mt-8 text-sm" 
          style={{ color: '#00B8A9', opacity: 0.7 }}
          animate={{ opacity: isPaused ? 1 : 0.7 }}
        >
          <motion.span
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {isPaused ? 'Paused' : 'Auto-scrolling'}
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
};

export default Partners;
