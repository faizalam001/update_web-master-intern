import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';
import { FiMail, FiUser, FiMessageSquare, FiSend, FiMapPin, FiPhone, FiClock } from 'react-icons/fi';

export function EnhancedContact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFocused, setIsFocused] = useState({
    name: false,
    email: false,
    message: false
  });

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const response = await fetch('https://formspree.io/f/xbdlzzly', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast.success('Message sent successfully! We\'ll get back to you soon.');
        setFormData({ name: '', email: '', message: '' });
        setErrors({});
      } else {
        toast.error('Something went wrong. Please try again.');
      }
    } catch (error) {
      toast.error('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleFocus = (field) => {
    setIsFocused(prev => ({ ...prev, [field]: true }));
  };

  const handleBlur = (field) => {
    setIsFocused(prev => ({ ...prev, [field]: false }));
  };

  return (
    <>
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#1A4D4D',
            color: '#fff',
            borderRadius: '12px',
            fontSize: '14px',
          },
          success: {
            iconTheme: {
              primary: '#00B8A9',
              secondary: '#fff',
            },
          },
          error: {
            iconTheme: {
              primary: '#FF8C42',
              secondary: '#fff',
            },
          },
        }}
      />
      
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Animated background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              x: [0, 100, 0],
              y: [0, -100, 0],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute -top-1/4 -left-1/4 w-[600px] h-[600px] rounded-full opacity-20"
            style={{ 
              background: 'radial-gradient(circle, #00B8A9 0%, transparent 70%)', 
              filter: 'blur(100px)' 
            }}
          />
          <motion.div
            animate={{
              x: [0, -100, 0],
              y: [0, 100, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear"
            }}
            className="absolute -bottom-1/4 -right-1/4 w-[600px] h-[600px] rounded-full opacity-20"
            style={{ 
              background: 'radial-gradient(circle, #FF8C42 0%, transparent 70%)', 
              filter: 'blur(100px)' 
            }}
          />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="inline-block px-6 py-3 rounded-full text-sm font-bold mb-6 backdrop-blur-sm"
              style={{ 
                backgroundColor: 'rgba(0,184,169,0.15)', 
                color: '#00B8A9', 
                border: '2px solid rgba(0,184,169,0.3)' 
              }}
            >
              Get In Touch
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-4xl md:text-5xl font-bold mb-6"
              style={{ color: '#1A4D4D' }}
            >
              Let's Start a Conversation
            </motion.h2>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl md:text-2xl font-light max-w-3xl mx-auto"
              style={{ color: '#2D2D2D' }}
            >
              Ready to transform your career with global internship opportunities? We're here to help you every step of the way.
            </motion.p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="space-y-8"
            >
              <div className="bg-white p-8 rounded-3xl shadow-2xl backdrop-blur-sm border-2 border-opacity-10"
                   style={{ borderColor: 'rgba(0,184,169,0.1)' }}>
                <h3 className="text-2xl font-bold mb-6" style={{ color: '#1A4D4D' }}>
                  Contact Information
                </h3>
                
                <div className="space-y-6">
                  <motion.div
                    whileHover={{ scale: 1.02, x: 5 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                         style={{ background: 'linear-gradient(135deg, #00B8A9 0%, #1A4D4D 100%)' }}>
                      <FiMail className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1" style={{ color: '#1A4D4D' }}>Email Us</h4>
                      <p style={{ color: '#2D2D2D' }}>info@praktikax.com</p>
                      <p className="text-sm mt-1" style={{ color: '#666' }}>We respond within 24 hours</p>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.02, x: 5 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                         style={{ background: 'linear-gradient(135deg, #FF8C42 0%, #FF6B2B 100%)' }}>
                      <FiPhone className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1" style={{ color: '#1A4D4D' }}>Call Us</h4>
                      <p style={{ color: '#2D2D2D' }}>+1 (555) 123-4567</p>
                      <p className="text-sm mt-1" style={{ color: '#666' }}>Mon-Fri 9AM-6PM EST</p>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.02, x: 5 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                         style={{ background: 'linear-gradient(135deg, #1A4D4D 0%, #0A2A2A 100%)' }}>
                      <FiMapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1" style={{ color: '#1A4D4D' }}>Visit Us</h4>
                      <p style={{ color: '#2D2D2D' }}>123 Innovation Drive</p>
                      <p style={{ color: '#2D2D2D' }}>Tech City, TC 12345</p>
                    </div>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.02, x: 5 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                         style={{ background: 'linear-gradient(135deg, #00B8A9 0%, #FF8C42 100%)' }}>
                      <FiClock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold mb-1" style={{ color: '#1A4D4D' }}>Business Hours</h4>
                      <p style={{ color: '#2D2D2D' }}>Monday - Friday: 9AM - 6PM</p>
                      <p style={{ color: '#2D2D2D' }}>Saturday: 10AM - 4PM</p>
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Quick Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.7 }}
                className="grid grid-cols-2 gap-4"
              >
                <div className="bg-white p-6 rounded-2xl shadow-lg text-center border-2 border-opacity-10"
                     style={{ borderColor: 'rgba(0,184,169,0.1)' }}>
                  <div className="text-3xl font-bold mb-2" style={{ color: '#00B8A9' }}>24h</div>
                  <div className="text-sm font-medium" style={{ color: '#2D2D2D' }}>Response Time</div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-lg text-center border-2 border-opacity-10"
                     style={{ borderColor: 'rgba(255,140,66,0.1)' }}>
                  <div className="text-3xl font-bold mb-2" style={{ color: '#FF8C42' }}>98%</div>
                  <div className="text-sm font-medium" style={{ color: '#2D2D2D' }}>Satisfaction</div>
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="relative"
            >
              <form onSubmit={handleSubmit} className="relative bg-white p-10 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-sm border-2 border-opacity-10"
                    style={{ borderColor: 'rgba(0,184,169,0.1)' }}>
                {/* Gradient top border */}
                <div className="absolute top-0 left-0 w-full h-2" 
                     style={{ background: 'linear-gradient(90deg, #00B8A9 0%, #FF8C42 100%)' }}></div>
                
                <h3 className="text-2xl font-bold mb-8" style={{ color: '#1A4D4D' }}>
                  Send us a Message
                </h3>

                {/* Name Field */}
                <motion.div
                  animate={{ scale: isFocused.name ? 1.02 : 1 }}
                  transition={{ duration: 0.2 }}
                  className="mb-6"
                >
                  <label className="flex items-center gap-2 font-bold mb-3 text-base" style={{ color: '#1A4D4D' }}>
                    <FiUser className="w-4 h-4" />
                    Your Name
                  </label>
                  <motion.input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    onFocus={() => handleFocus('name')}
                    onBlur={() => handleBlur('name')}
                    className={`w-full px-6 py-4 border-2 rounded-xl focus:outline-none transition-all duration-300 ${
                      errors.name ? 'border-red-400' : isFocused.name ? 'border-teal-500' : 'border-opacity-20'
                    }`}
                    style={{ 
                      borderColor: errors.name ? '#ef4444' : isFocused.name ? '#00B8A9' : 'rgba(0,184,169,0.2)',
                      backgroundColor: isFocused.name ? 'rgba(0,184,169,0.02)' : 'transparent'
                    }}
                    placeholder="John Doe"
                    whileFocus={{ scale: 1.01 }}
                  />
                  {errors.name && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-500 text-sm mt-2"
                    >
                      {errors.name}
                    </motion.p>
                  )}
                </motion.div>

                {/* Email Field */}
                <motion.div
                  animate={{ scale: isFocused.email ? 1.02 : 1 }}
                  transition={{ duration: 0.2 }}
                  className="mb-6"
                >
                  <label className="flex items-center gap-2 font-bold mb-3 text-base" style={{ color: '#1A4D4D' }}>
                    <FiMail className="w-4 h-4" />
                    Email Address
                  </label>
                  <motion.input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    onFocus={() => handleFocus('email')}
                    onBlur={() => handleBlur('email')}
                    className={`w-full px-6 py-4 border-2 rounded-xl focus:outline-none transition-all duration-300 ${
                      errors.email ? 'border-red-400' : isFocused.email ? 'border-teal-500' : 'border-opacity-20'
                    }`}
                    style={{ 
                      borderColor: errors.email ? '#ef4444' : isFocused.email ? '#00B8A9' : 'rgba(0,184,169,0.2)',
                      backgroundColor: isFocused.email ? 'rgba(0,184,169,0.02)' : 'transparent'
                    }}
                    placeholder="john@example.com"
                    whileFocus={{ scale: 1.01 }}
                  />
                  {errors.email && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-500 text-sm mt-2"
                    >
                      {errors.email}
                    </motion.p>
                  )}
                </motion.div>

                {/* Message Field */}
                <motion.div
                  animate={{ scale: isFocused.message ? 1.02 : 1 }}
                  transition={{ duration: 0.2 }}
                  className="mb-8"
                >
                  <label className="flex items-center gap-2 font-bold mb-3 text-base" style={{ color: '#1A4D4D' }}>
                    <FiMessageSquare className="w-4 h-4" />
                    Your Message
                  </label>
                  <motion.textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    onFocus={() => handleFocus('message')}
                    onBlur={() => handleBlur('message')}
                    rows="6"
                    className={`w-full px-6 py-4 border-2 rounded-xl focus:outline-none transition-all duration-300 resize-none ${
                      errors.message ? 'border-red-400' : isFocused.message ? 'border-teal-500' : 'border-opacity-20'
                    }`}
                    style={{ 
                      borderColor: errors.message ? '#ef4444' : isFocused.message ? '#00B8A9' : 'rgba(0,184,169,0.2)',
                      backgroundColor: isFocused.message ? 'rgba(0,184,169,0.02)' : 'transparent'
                    }}
                    placeholder="Tell us how we can help you launch your global internship journey..."
                    whileFocus={{ scale: 1.01 }}
                  />
                  {errors.message && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-red-500 text-sm mt-2"
                    >
                      {errors.message}
                    </motion.p>
                  )}
                </motion.div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  className="group relative w-full py-5 text-white rounded-xl font-bold text-lg overflow-hidden disabled:cursor-not-allowed"
                  style={{ backgroundColor: '#00B8A9' }}
                  whileHover={{ scale: !isSubmitting ? 1.02 : 1, y: !isSubmitting ? -2 : 0 }}
                  whileTap={{ scale: !isSubmitting ? 0.98 : 1 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-3">
                    {isSubmitting ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                        />
                        Sending...
                      </>
                    ) : (
                      <>
                        <FiSend className="w-5 h-5" />
                        Send Message
                      </>
                    )}
                  </span>
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" 
                       style={{ background: 'linear-gradient(45deg, rgba(255,255,255,0.2) 0%, transparent 100%)' }}></div>
                </motion.button>

                <p className="text-center text-sm mt-6 font-medium" style={{ color: '#2D2D2D', opacity: 0.7 }}>
                  We typically respond within 24 hours
                </p>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
