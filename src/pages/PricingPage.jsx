import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import { useDarkMode } from '../shared/useDarkMode';

gsap.registerPlugin(ScrollTrigger);

const PricingPage = () => {
  const { darkMode } = useDarkMode();
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const sectionRef = useRef(null);

  const pricingPlans = [
    {
      id: 'starter',
      name: 'Starter',
      description: 'Perfect for beginners exploring tech careers',
      price: { monthly: 29, yearly: 290 },
      features: [
        'Access to 50+ beginner courses',
        'Basic coding exercises',
        'Community forum access',
        'Email support',
        'Course completion certificates',
        'Mobile app access'
      ],
      limitations: [
        'No live instructor sessions',
        'Limited mentorship hours',
        'No job placement assistance'
      ],
      popular: false,
      color: 'from-blue-500 to-blue-600'
    },
    {
      id: 'professional',
      name: 'Professional',
      description: 'Ideal for career changers and upskillers',
      price: { monthly: 79, yearly: 790 },
      features: [
        'Access to 200+ courses',
        'Advanced projects and assignments',
        'Live Q&A sessions',
        'Priority email support',
        'Professional certificates',
        'Portfolio reviews',
        'Interview preparation',
        'Mobile app offline access'
      ],
      limitations: [
        'Limited 1-on-1 mentorship',
        'Basic job placement support'
      ],
      popular: true,
      color: 'from-teal-500 to-orange-500'
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      description: 'Complete career transformation package',
      price: { monthly: 199, yearly: 1990 },
      features: [
        'Unlimited course access',
        'Personalized learning paths',
        '1-on-1 mentorship (10 hours/month)',
        'Live instructor sessions',
        'Premium career support',
        'Job guarantee (terms apply)',
        'Executive coaching',
        'Team collaboration tools',
        'Custom learning dashboard',
        'API access for organizations'
      ],
      limitations: [],
      popular: false,
      color: 'from-purple-500 to-purple-600'
    }
  ];

  const addOns = [
    {
      id: 'mentorship',
      name: 'Premium Mentorship',
      description: 'Personalized guidance from industry experts',
      price: 199,
      period: 'month',
      features: [
        '20 hours 1-on-1 mentoring',
        'Career path planning',
        'Resume and LinkedIn optimization',
        'Technical interview preparation',
        'Industry networking opportunities'
      ]
    },
    {
      id: 'certification',
      name: 'Professional Certification',
      description: 'Industry-recognized certification exams',
      price: 299,
      period: 'exam',
      features: [
        'Official certification exam',
        'Proctored testing environment',
        'Digital badge and certificate',
        'LinkedIn verification',
        'Lifetime validity'
      ]
    },
    {
      id: 'enterprise',
      name: 'Team Training',
      description: 'Custom training for your organization',
      price: 999,
      period: 'user/month',
      features: [
        'Custom curriculum development',
        'Dedicated account manager',
        'Team progress tracking',
        'Corporate branding',
        'Bulk pricing discounts',
        'SLA guarantee'
      ]
    }
  ];

  const getDiscountedPrice = (plan) => {
    if (billingCycle === 'yearly') {
      return Math.floor(plan.price.yearly / 12);
    }
    return plan.price[billingCycle];
  };

  const getSavings = (plan) => {
    if (billingCycle === 'yearly') {
      const monthlyTotal = plan.price.monthly * 12;
      const yearlyTotal = plan.price.yearly;
      return monthlyTotal - yearlyTotal;
    }
    return 0;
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
      ".pricing-card",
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
        stagger: 0.2,
        ease: "back.out(1.7)"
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
              Simple, Transparent Pricing
            </motion.h1>
            <motion.p 
              className={`text-xl md:text-2xl ${darkMode ? 'text-gray-300' : 'text-gray-600'} max-w-3xl mx-auto mb-8`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Choose the perfect plan for your learning journey and career goals
            </motion.p>

            {/* Billing Toggle */}
            <motion.div 
              className="inline-flex items-center p-1 rounded-xl bg-gray-200 dark:bg-gray-700"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  billingCycle === 'monthly' 
                    ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-lg' 
                    : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                Monthly Billing
              </button>
              <button
                onClick={() => setBillingCycle('yearly')}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  billingCycle === 'yearly' 
                    ? 'bg-white dark:bg-gray-800 text-gray-900 dark:text-white shadow-lg' 
                    : 'text-gray-600 dark:text-gray-400'
                }`}
              >
                Yearly Billing
                <span className="ml-2 px-2 py-1 bg-green-500 text-white text-xs rounded-full">
                  Save 20%
                </span>
              </button>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Pricing Cards */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <AnimatePresence>
              {pricingPlans.map((plan, index) => (
                <motion.div
                  key={plan.id}
                  className="pricing-card"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -30 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ 
                    y: -20,
                    scale: plan.popular ? 1.05 : 1.02
                  }}
                >
                  <div className={`h-full p-8 rounded-3xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-xl border ${darkMode ? 'border-gray-700' : 'border-gray-200'} ${plan.popular ? 'ring-2 ring-teal-500' : ''}`}>
                    {plan.popular && (
                      <div className="mb-4">
                        <span className="px-4 py-2 bg-gradient-to-r from-teal-500 to-orange-500 text-white rounded-full text-sm font-medium">
                          MOST POPULAR
                        </span>
                      </div>
                    )}
                    
                    <h3 className={`text-2xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      {plan.name}
                    </h3>
                    
                    <p className={`mb-6 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {plan.description}
                    </p>
                    
                    <div className="mb-6">
                      <div className="flex items-baseline">
                        <span className={`text-4xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                          ${getDiscountedPrice(plan)}
                        </span>
                        <span className={`ml-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                          /{billingCycle === 'monthly' ? 'month' : 'month (billed yearly)'}
                        </span>
                      </div>
                      {billingCycle === 'yearly' && getSavings(plan) > 0 && (
                        <p className="text-green-500 text-sm mt-1">
                          Save ${getSavings(plan)} per year
                        </p>
                      )}
                    </div>
                    
                    <motion.button
                      onClick={() => setSelectedPlan(plan.id)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`w-full py-3 rounded-xl font-medium transition-all mb-6 ${
                        plan.popular 
                          ? 'bg-gradient-to-r from-teal-500 to-orange-500 text-white hover:from-teal-600 hover:to-orange-600'
                          : darkMode 
                            ? 'bg-gray-700 text-white hover:bg-gray-600'
                            : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
                      }`}
                    >
                      {selectedPlan === plan.id ? 'Selected' : 'Choose Plan'}
                    </motion.button>
                    
                    <div className="space-y-3">
                      <h4 className={`font-medium ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                        What's included:
                      </h4>
                      {plan.features.map((feature, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <span className="text-green-500">✓</span>
                          <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                            {feature}
                          </span>
                        </div>
                      ))}
                      {plan.limitations.map((limitation, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <span className="text-gray-400">—</span>
                          <span className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-500'}`}>
                            {limitation}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Add-ons Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Enhance Your Learning
            </h2>
            <p className={`text-xl ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              Add these powerful services to accelerate your career growth
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {addOns.map((addOn, index) => (
              <motion.div
                key={addOn.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
                className={`p-6 rounded-2xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}
              >
                <h3 className={`text-xl font-bold mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  {addOn.name}
                </h3>
                <p className={`mb-4 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                  {addOn.description}
                </p>
                <div className="mb-4">
                  <span className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                    ${addOn.price}
                  </span>
                  <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    /{addOn.period}
                  </span>
                </div>
                <div className="space-y-2 mb-6">
                  {addOn.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="text-teal-500">✓</span>
                      <span className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-2 bg-gradient-to-r from-teal-500 to-orange-500 text-white rounded-lg font-medium hover:from-teal-600 hover:to-orange-600 transition-all"
                >
                  Add to Plan
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`p-12 rounded-3xl ${darkMode ? 'bg-gradient-to-r from-gray-800 to-gray-700' : 'bg-gradient-to-r from-teal-50 to-orange-50'} border ${darkMode ? 'border-gray-600' : 'border-gray-200'}`}
          >
            <h2 className={`text-3xl font-bold mb-8 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Frequently Asked Questions
            </h2>
            <div className="space-y-6">
              <div>
                <h3 className={`text-lg font-medium mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Can I change my plan anytime?
                </h3>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Yes! You can upgrade or downgrade your plan at any time. Changes take effect at the next billing cycle.
                </p>
              </div>
              <div>
                <h3 className={`text-lg font-medium mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  Is there a free trial?
                </h3>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  Yes, we offer a 14-day free trial for all paid plans. No credit card required to start.
                </p>
              </div>
              <div>
                <h3 className={`text-lg font-medium mb-2 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                  What payment methods do you accept?
                </h3>
                <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                  We accept all major credit cards, PayPal, and bank transfers for enterprise accounts.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className={`p-12 rounded-3xl bg-gradient-to-r from-teal-500 to-orange-500 text-white`}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your Journey?
            </h2>
            <p className="text-xl mb-8">
              Join thousands of learners who transformed their careers with PraktikaX
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-gray-900 rounded-xl font-medium hover:bg-gray-100 transition-all"
              >
                Start Free Trial
              </motion.button>
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-xl font-medium hover:bg-white hover:text-gray-900 transition-all"
                >
                  Talk to Sales
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default PricingPage;
