import React, { useEffect, useRef } from "react";

import { Link } from "react-router-dom";

import { motion, useScroll, useTransform, useSpring } from "framer-motion";

import { useInView } from "react-intersection-observer";

import { gsap } from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

import { TypewriterWords } from './TypewriterText';

import { AnimatedCounter } from './AnimatedCounter';



gsap.registerPlugin(ScrollTrigger);



export function Hero() {

  const heroRef = useRef(null);

  const titleRef = useRef(null);

  const subtitleRef = useRef(null);

  const statsRef = useRef(null);

  const imageRef = useRef(null);

  const floatingCardsRef = useRef([]);

  

  const { scrollYProgress } = useScroll({

    target: heroRef,

    offset: ["start start", "end start"]

  });

  

  const y = useTransform(scrollYProgress, [0, 1], [0, -200]);

  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  

  const [ref, inView] = useInView({

    threshold: 0.1,

    triggerOnce: true

  });

  

  const springConfig = { damping: 20, stiffness: 300 };

  const springY = useSpring(y, springConfig);

  const springScale = useSpring(scale, springConfig);

  useEffect(() => {

    if (!heroRef.current) return;

    

    // GSAP Timeline for advanced animations

    const tl = gsap.timeline({

      defaults: { ease: "power3.out" }

    });

    

    // Animate background elements

    tl.fromTo(

      ".bg-orb-1",

      { scale: 0, opacity: 0, rotation: 0 },

      { scale: 1, opacity: 0.3, rotation: 360, duration: 2, ease: "power2.inOut" }

    )

    .fromTo(

      ".bg-orb-2",

      { scale: 0, opacity: 0, rotation: 0 },

      { scale: 1, opacity: 0.3, rotation: -360, duration: 2, ease: "power2.inOut" },

      "-=1.5"

    )

    .fromTo(

      ".bg-orb-3",

      { scale: 0, opacity: 0 },

      { scale: 1, opacity: 0.1, duration: 2.5, ease: "power2.inOut" },

      "-=2"

    );

    

    // Animate title with stagger

    tl.fromTo(

      titleRef.current?.children || [],

      { y: 100, opacity: 0, rotationX: -90 },

      { 

        y: 0, 

        opacity: 1, 

        rotationX: 0, 

        duration: 1.2,

        stagger: 0.2,

        ease: "back.out(1.7)"

      },

      "-=1"

    );

    

    // Animate subtitle

    tl.fromTo(

      subtitleRef.current,

      { y: 50, opacity: 0, skewY: 5 },

      { y: 0, opacity: 1, skewY: 0, duration: 1, ease: "power3.out" },

      "-=0.5"

    );

    

    // Animate stats with stagger

    tl.fromTo(

      statsRef.current?.children || [],

      { y: 30, opacity: 0, scale: 0.8 },

      { 

        y: 0, 

        opacity: 1, 

        scale: 1, 

        duration: 0.8,

        stagger: 0.15,

        ease: "back.out(1.7)"

      },

      "-=0.3"

    );

    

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

      },

      "-=1"

    );

    

    // Animate floating cards

    floatingCardsRef.current.forEach((card, index) => {

      if (card) {

        tl.fromTo(

          card,

          { 

            scale: 0, 

            opacity: 0, 

            rotation: index % 2 === 0 ? -180 : 180,

            y: 50

          },

          { 

            scale: 1, 

            opacity: 1, 

            rotation: 0,

            y: 0,

            duration: 0.8,

            ease: "back.out(1.7)"

          },

          `-=${1.2 - index * 0.2}`

        );

      }

    });

    

    // Continuous floating animation

    gsap.to(".float-animation", {

      y: "-=20",

      duration: 3,

      repeat: -1,

      yoyo: true,

      ease: "power1.inOut",

      stagger: 0.5

    });

    

    // Parallax effect on scroll

    ScrollTrigger.create({

      trigger: heroRef.current,

      start: "top top",

      end: "bottom top",

      scrub: 1,

      onUpdate: (self) => {

        gsap.to(".parallax-element", {

          y: self.progress * -100,

          ease: "none"

        });

      }

    });

    

    return () => {

      ScrollTrigger.getAll().forEach(trigger => trigger.kill());

    };

  }, []);

  

  return (

    <section id="hero" ref={heroRef} className="relative pt-20 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden" style={{ background: 'linear-gradient(135deg, #0A2A2A 0%, #1A4D4D 50%, #00B8A9 100%)', perspective: '1000px' }}>

      {/* Animated background elements */}

      <div className="absolute inset-0 overflow-hidden pointer-events-none">

        <div className="bg-orb-1 absolute -top-1/4 -left-1/4 w-[300px] h-[300px] sm:w-[600px] sm:h-[600px] rounded-full opacity-30 float-animation parallax-element" style={{ background: 'radial-gradient(circle, #FF8C42 0%, transparent 70%)', filter: 'blur(100px)' }}></div>

        <div className="bg-orb-2 absolute -bottom-1/4 -right-1/4 w-[300px] h-[300px] sm:w-[600px] sm:h-[600px] rounded-full opacity-30 float-animation parallax-element" style={{ background: 'radial-gradient(circle, #00B8A9 0%, transparent 70%)', filter: 'blur(100px)' }}></div>

        <div className="bg-orb-3 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] sm:w-[800px] sm:h-[800px] rounded-full opacity-10 float-animation parallax-element" style={{ background: 'radial-gradient(circle, #FFFFFF 0%, transparent 60%)', filter: 'blur(60px)' }}></div>

        

        {/* Particle effects */}

        {[...Array(20)].map((_, i) => (

          <motion.div

            key={i}

            className="absolute w-1 h-1 bg-white rounded-full"

            style={{

              left: `${Math.random() * 100}%`,

              top: `${Math.random() * 100}%`,

              opacity: Math.random() * 0.5

            }}

            animate={{

              y: [0, -100, 0],

              opacity: [0, 1, 0],

              scale: [0, 1, 0]

            }}

            transition={{

              duration: 3 + Math.random() * 2,

              repeat: Infinity,

              delay: Math.random() * 2

            }}

          />

        ))}

      </div>



      <motion.div 

        style={{ y: springY, opacity, scale: springScale }}

        className="max-w-7xl mx-auto relative z-10"

      >

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Content */}

          <div className="text-center lg:text-left">

            <motion.div 

              ref={ref}

              initial={{ opacity: 0, y: 20 }}

              animate={inView ? { opacity: 1, y: 0 } : {}}

              transition={{ duration: 0.6, delay: 0.1 }}

              whileHover={{ 

                scale: 1.05, 

                boxShadow: "0 20px 40px rgba(0, 184, 169, 0.3)" 

              }}

              className="inline-flex items-center gap-2 mb-8 px-6 py-3 rounded-full backdrop-blur-xl" 

              style={{ background: 'linear-gradient(135deg, rgba(0, 184, 169, 0.2) 0%, rgba(255, 140, 66, 0.2) 100%)', border: '1px solid rgba(255, 255, 255, 0.25)' }}

            >

              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">

                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />

              </svg>

              <span className="text-white font-semibold text-sm">The #1 Global Internship Platform</span>

            </motion.div>

            

            <div ref={titleRef} className="mb-8">

              <motion.h1 

                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight text-white"

                style={{ transformStyle: 'preserve-3d' }}

              >

                <TypewriterWords 

                  words={['Industry-Led', 'Internships', '&', 'Training', 'Programs']}

                  speed={150}

                  delay={500}

                />

              </motion.h1>

              

              <motion.h2 

                ref={subtitleRef}

                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight mt-2 text-orange-300" 

                style={{ background: 'linear-gradient(135deg, #FF8C42 0%, #FFB88C 100%)', WebkitBackgroundClip: 'text' }}

              >

                <TypewriterWords 

                  words={['Built', 'with', 'Universities', '&', 'Experts']}

                  speed={150}

                  delay={2500}

                />

              </motion.h2>

            </div>

            

            <motion.p 

              initial={{ opacity: 0, y: 20 }}

              animate={{ opacity: 1, y: 0 }}

              transition={{ duration: 0.6, delay: 3 }}

              className="text-lg md:text-xl mb-10 max-w-xl text-white/80 leading-relaxed"

              whileHover={{ scale: 1.02 }}

            >

              Real projects, real supervision, online, hybrid, or on-site delivery.

            </motion.p>

            

            <motion.div 

              initial={{ opacity: 0, y: 20 }}

              animate={{ opacity: 1, y: 0 }}

              transition={{ duration: 0.6, delay: 3.3 }}

              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12"

            >

              <motion.div

                whileHover={{ scale: 1.05 }}

                whileTap={{ scale: 0.95 }}

              >

                <Link to="/programs" className="group btn-primary btn-press flex items-center justify-center gap-3 px-6 py-3 sm:px-8 sm:py-4 text-white rounded-2xl font-bold text-base sm:text-lg relative overflow-hidden">

                  <motion.div

                    className="absolute inset-0 bg-gradient-to-r from-teal-500 to-orange-500"

                    initial={{ x: "-100%" }}

                    whileHover={{ x: "0%" }}

                    transition={{ duration: 0.3 }}

                  />

                  <span className="relative z-10 flex items-center gap-3">

                    <motion.svg 

                      className="w-6 h-6" 

                      whileHover={{ x: 5 }}

                      transition={{ duration: 0.2 }}

                      fill="none" 

                      stroke="currentColor" 

                      viewBox="0 0 24 24"

                    >

                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />

                    </motion.svg>

                    <span>Explore Programs</span>

                  </span>

                </Link>

              </motion.div>

              

              <motion.div

                whileHover={{ scale: 1.05 }}

                whileTap={{ scale: 0.95 }}

              >

                <Link to="/partnerships" className="group btn-secondary btn-press flex items-center justify-center gap-3 px-6 py-3 sm:px-8 sm:py-4 text-white rounded-2xl font-bold text-base sm:text-lg relative overflow-hidden border border-white/20 backdrop-blur-xl">

                  <motion.div

                    className="absolute inset-0 bg-white/10"

                    initial={{ opacity: 0 }}

                    whileHover={{ opacity: 1 }}

                    transition={{ duration: 0.3 }}

                  />

                  <span className="relative z-10 flex items-center gap-3">

                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />

                    </svg>

                    <span>Partner With Us</span>

                  </span>

                </Link>

              </motion.div>

            </motion.div>



            {/* Stats */}

            <motion.div

              ref={statsRef}

              initial={{ opacity: 0, y: 20 }}

              animate={{ opacity: 1, y: 0 }}

              transition={{ duration: 0.6, delay: 3.6 }}

              className="flex flex-wrap justify-center lg:justify-start gap-8"

            >

              <motion.div 

                className="text-center"

                whileHover={{ scale: 1.1, rotateY: 10 }}

                style={{ transformStyle: 'preserve-3d' }}

              >

                <div className="text-3xl font-bold text-white mb-1">

                  <AnimatedCounter end={90} suffix="k+"  />

                </div>

                <div className="text-sm text-white/60">Internships</div>

              </motion.div>



              <div className="w-px h-12 bg-white/20 hidden sm:block"></div>



              <motion.div 

                className="text-center"

                whileHover={{ scale: 1.1, rotateY: 10 }}

                style={{ transformStyle: 'preserve-3d' }}

              >

                <div className="text-3xl font-bold text-white mb-1">

                  <AnimatedCounter end={60} suffix="+"  />

                </div>

                <div className="text-sm text-white/60">Countries</div>

              </motion.div>



              <div className="w-px h-12 bg-white/20 hidden sm:block"></div>



              <motion.div 

                className="text-center"

                whileHover={{ scale: 1.1, rotateY: 10 }}

                style={{ transformStyle: 'preserve-3d' }}

              >

                <div className="text-3xl font-bold text-white mb-1">

                  <AnimatedCounter end={95} suffix="%" />

                </div>

                <div className="text-sm text-white/60">Satisfaction</div>

              </motion.div>

            </motion.div>



          </div>



          {/* Right Image */}

          <motion.div 

            ref={imageRef}

            initial={{ opacity: 0, x: 50 }}

            animate={{ opacity: 1, x: 0 }}

            transition={{ duration: 0.8, delay: 0.5 }}

            className="relative hidden lg:block"

            style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}

          >

            <div className="relative">

              {/* Decorative elements */}

              <div className="absolute -top-8 -left-8 w-72 h-72 rounded-full opacity-20 float-animation" style={{ background: 'linear-gradient(135deg, #FF8C42 0%, transparent 70%)', filter: 'blur(40px)', animationDelay: '0s' }}></div>

              <div className="absolute -bottom-8 -right-8 w-72 h-72 rounded-full opacity-20 float-animation" style={{ background: 'linear-gradient(135deg, #00B8A9 0%, transparent 70%)', filter: 'blur(40px)', animationDelay: '1.5s' }}></div>

              

              {/* Main image */}

              <motion.div 

                className="relative rounded-3xl overflow-hidden" 

                style={{ boxShadow: '0 40px 80px rgba(0, 0, 0, 0.3)' }}

                whileHover={{ 

                  scale: 1.05,

                  rotateY: 5,

                  rotateX: -5,

                  boxShadow: '0 60px 120px rgba(0, 0, 0, 0.4)'

                }}

                transition={{ duration: 0.3 }}

              >

                <img 

                  src="/internship_girl_img.png" 

                  alt="Intern working remotely" 

                  className="w-full h-auto object-cover"

                />

                <motion.div 

                  className="absolute inset-0" 

                  style={{ background: 'linear-gradient(135deg, rgba(0, 184, 169, 0.1) 0%, rgba(255, 140, 66, 0.1) 100%)' }}

                  initial={{ opacity: 0 }}

                  whileHover={{ opacity: 1 }}

                  transition={{ duration: 0.3 }}

                />

              </motion.div>



              {/* Floating cards */}

              <motion.div 

                ref={el => floatingCardsRef.current[0] = el}

                className="absolute -left-12 top-1/4 p-4 rounded-2xl backdrop-blur-xl" 

                style={{ background: 'rgba(255, 255, 255, 0.95)', boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)' }}

                whileHover={{ 

                  scale: 1.1,

                  rotate: 5,

                  boxShadow: '0 30px 60px rgba(0, 0, 0, 0.25)'

                }}

                animate={{

                  y: [0, -10, 0],

                }}

                transition={{

                  duration: 3,

                  repeat: Infinity,

                  ease: "easeInOut"

                }}

              >

                <div className="flex items-center gap-3">

                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #00B8A9 0%, #1A4D4D 100%)' }}>

                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />

                    </svg>

                  </div>

                  <div>

                    <div className="text-sm font-bold" style={{ color: '#1A4D4D' }}>Guaranteed</div>

                    <div className="text-xs" style={{ color: '#2D2D2D' }}>100% Placement</div>

                  </div>

                </div>

              </motion.div>



              <motion.div 

                ref={el => floatingCardsRef.current[1] = el}

                className="absolute -right-8 bottom-1/4 p-4 rounded-2xl backdrop-blur-xl" 

                style={{ background: 'rgba(255, 255, 255, 0.95)', boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)' }}

                whileHover={{ 

                  scale: 1.1,

                  rotate: -5,

                  boxShadow: '0 30px 60px rgba(0, 0, 0, 0.25)'

                }}

                animate={{

                  y: [0, -10, 0],

                }}

                transition={{

                  duration: 4,

                  repeat: Infinity,

                  ease: "easeInOut",

                  delay: 1

                }}

              >

                <div className="flex items-center gap-3">

                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #FF8C42 0%, #FF6B2B 100%)' }}>

                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">

                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />

                    </svg>

                  </div>

                  <div>

                    <div className="text-sm font-bold" style={{ color: '#1A4D4D' }}>Global</div>

                    <div className="text-xs" style={{ color: '#2D2D2D' }}>80+ Countries</div>

                  </div>

                </div>

              </motion.div>

            </div>

          </motion.div>

        </div>

      </motion.div>

    </section>

  );

}