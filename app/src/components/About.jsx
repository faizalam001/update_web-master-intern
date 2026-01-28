import { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useSpring as useReactSpring, animated } from '@react-spring/web';
import { AnimatedCounter } from './AnimatedCounter';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const statsRef = useRef([]);
  const contentRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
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
  
  // Add useState import at the top
  const [hoveredStat, setHoveredStat] = useState(null);
  const stats = [
    { value: 250, suffix: 'k+', label: 'Global Internships', icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    )},
    { value: 80, suffix: '+', label: 'Countries', icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )},
    { value: 95, suffix: '%', label: 'Intern Satisfaction', icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    )},
    { value: '1 in 3', suffix: '', label: 'Interns Hired', icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    )}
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
    
    // Animate image with 3D effect
    tl.fromTo(
      imageRef.current,
      { 
        scale: 0.8, 
        opacity: 0, 
        rotationY: -45,
        rotationX: 15,
        transformPerspective: 1000
      },
      { 
        scale: 1, 
        opacity: 1, 
        rotationY: 0,
        rotationX: 0,
        duration: 1.5,
        ease: "power3.out"
      }
    );
    
    // Animate content
    tl.fromTo(
      contentRef.current,
      { y: 100, opacity: 0, skewY: 3 },
      { y: 0, opacity: 1, skewY: 0, duration: 1.2, ease: "power3.out" },
      "-=1"
    );
    
    // Animate stats with stagger
    tl.fromTo(
      statsRef.current,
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
        duration: 0.8,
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
      if (!imageRef.current) return;
      const rect = imageRef.current.getBoundingClientRect();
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
      id="about" 
      className="py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden" 
      style={{ 
        background: 'linear-gradient(180deg, #FFFFFF 0%, rgba(0,184,169,0.05) 100%)',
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
              y: [0, -70, 0],
              x: [0, 35, 0],
              opacity: [0, 0.7, 0],
              scale: [0, 1, 0]
            }}
            transition={{
              duration: 5 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
          />
        ))}
      </div>

      <motion.div 
        style={{ y, opacity }}
        className="max-w-7xl mx-auto"
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Image */}
          <motion.div 
            ref={imageRef}
            className="relative order-2 lg:order-1"
            style={{
              transform: `rotateY(${mousePosition.x * 0.05}deg) rotateX(${-mousePosition.y * 0.05}deg)`,
              transformStyle: 'preserve-3d'
            }}
          >
            <div className="relative">
              {/* Decorative elements */}
              <motion.div 
                className="absolute -top-8 -left-8 w-72 h-72 rounded-full opacity-20" 
                style={{ background: 'linear-gradient(135deg, #00B8A9 0%, transparent 70%)', filter: 'blur(40px)' }}
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.2, 0.3, 0.2]
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div 
                className="absolute -bottom-8 -right-8 w-72 h-72 rounded-full opacity-20" 
                style={{ background: 'linear-gradient(135deg, #FF8C42 0%, transparent 70%)', filter: 'blur(40px)' }}
                animate={{
                  scale: [1.2, 1, 1.2],
                  opacity: [0.2, 0.3, 0.2]
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 2
                }}
              />
              
              {/* Main image */}
              <motion.div 
                className="relative rounded-3xl overflow-hidden" 
                style={{ boxShadow: '0 40px 80px rgba(0, 0, 0, 0.15)' }}
                whileHover={{ 
                  scale: 1.05,
                  rotateY: 5,
                  rotateX: -5,
                  boxShadow: '0 60px 120px rgba(0, 184, 169, 0.3)'
                }}
                transition={{ duration: 0.4 }}
              >
                <img 
                  src="/career-placement-girl.png" 
                  alt="Career success" 
                  className="w-full h-auto object-cover"
                />
                <motion.div 
                  className="absolute inset-0" 
                  style={{ background: 'linear-gradient(135deg, rgba(0, 184, 169, 0.1) 0%, rgba(255, 140, 66, 0.1) 100%)' }}
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.8 }}
                  transition={{ duration: 0.4 }}
                />
              </motion.div>

              {/* Stats grid overlay */}
              <div className="absolute -bottom-10 -right-10 grid grid-cols-2 gap-3">
                {stats.map((stat, index) => (
                  <motion.div 
                    key={index}
                    ref={el => statsRef.current[index] = el}
                    className="p-5 rounded-2xl backdrop-blur-xl" 
                    style={{ 
                      background: 'rgba(255, 255, 255, 0.95)', 
                      boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
                      transformStyle: 'preserve-3d'
                    }}
                    whileHover={{ 
                      scale: 1.1,
                      y: -10,
                      rotateY: 10,
                      rotateX: -10,
                      boxShadow: '0 30px 60px rgba(0, 184, 169, 0.3)'
                    }}
                    transition={{ duration: 0.4 }}
                    onMouseEnter={() => setHoveredStat(index)}
                    onMouseLeave={() => setHoveredStat(null)}
                  >
                    <motion.div 
                      className="flex items-center gap-2 mb-2"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.3 }}
                    >
                      <motion.div 
                        className="w-10 h-10 rounded-xl flex items-center justify-center" 
                        style={{ 
                          background: `linear-gradient(135deg, ${index % 2 === 0 ? '#00B8A9' : '#FF8C42'} 0%, ${index % 2 === 0 ? '#1A4D4D' : '#FF6B2B'} 100%)`, 
                          color: '#FFFFFF' 
                        }}
                        whileHover={{ 
                          scale: 1.2,
                          rotate: 360,
                          boxShadow: `0 15px 35px ${index % 2 === 0 ? 'rgba(0,184,169,0.5)' : 'rgba(255,140,66,0.5)'}`
                        }}
                        transition={{ duration: 0.6 }}
                      >
                        {stat.icon}
                      </motion.div>
                    </motion.div>
                    <motion.div 
                      className="text-2xl font-extrabold" 
                      style={{ color: index % 2 === 0 ? '#00B8A9' : '#FF8C42' }}
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {typeof stat.value === 'number' ? <AnimatedCounter end={stat.value} suffix={stat.suffix} /> : stat.value}
                    </motion.div>
                    <motion.div 
                      className="font-medium text-sm" 
                      style={{ color: '#1A4D4D' }}
                      whileHover={{ scale: 1.02 }}
                      transition={{ duration: 0.3 }}
                    >
                      {stat.label}
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Content */}
          <motion.div 
            ref={contentRef}
            className="order-1 lg:order-2"
          >
            <motion.div 
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full mb-8" 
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
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </motion.svg>
              <span className="font-semibold text-sm" style={{ color: '#00B8A9' }}>About Us</span>
            </motion.div>

            <motion.h2 
              className="text-4xl md:text-5xl font-bold mb-8 leading-tight" 
              style={{ color: '#1A4D4D' }}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            >
              The Future of Work is Changing. Are You Ready?
            </motion.h2>
            
            <motion.div 
              className="space-y-6 text-lg leading-relaxed" 
              style={{ color: '#2D2D2D' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              <motion.p
                whileHover={{ scale: 1.01, x: 10 }}
                transition={{ duration: 0.3 }}
              >
                As AI technology reshapes industries, work-based learning is more essential than ever. Real-world experience not only empowers learners but also equips employers with fresh talent ready to drive innovation.
              </motion.p>
              <motion.p
                whileHover={{ scale: 1.01, x: 10 }}
                transition={{ duration: 0.3 }}
              >
                We connect educators, companies, and interns to create lasting, meaningful impact. Our platform provides access to remote, pre-vetted interns for companies, helps educators seamlessly embed internships into their curriculum, and enables interns to launch their careers with global experience.
              </motion.p>
              <motion.div 
                className="font-medium p-6 rounded-2xl" 
                style={{ background: 'linear-gradient(135deg, rgba(0,184,169,0.1) 0%, rgba(255,140,66,0.1) 100%)', color: '#1A4D4D', borderLeft: '4px solid #00B8A9' }}
                whileHover={{ 
                  scale: 1.02,
                  x: 10,
                  boxShadow: '0 20px 40px rgba(0, 184, 169, 0.2)'
                }}
                transition={{ duration: 0.3 }}
              >
                What makes us different is our proven track record: 95% intern satisfaction rate and 1 in 3 interns hired post-program completion. We're shaping tomorrow's workforce, one internship at a time.
              </motion.div>
            </motion.div>

            <motion.div 
              className="mt-10 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <motion.button 
                className="group flex items-center gap-3 px-8 py-4 rounded-2xl font-bold text-lg" 
                style={{ background: 'linear-gradient(135deg, #00B8A9 0%, #1A4D4D 100%)', color: '#FFFFFF', boxShadow: '0 20px 40px rgba(0, 184, 169, 0.3)' }}
                whileHover={{ 
                  scale: 1.05,
                  y: -5,
                  boxShadow: '0 30px 60px rgba(0, 184, 169, 0.4)'
                }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.3 }}
              >
                <span>Learn More</span>
                <motion.svg 
                  className="w-5 h-5" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                  whileHover={{ x: 5 }}
                  transition={{ duration: 0.3 }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </motion.svg>
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}