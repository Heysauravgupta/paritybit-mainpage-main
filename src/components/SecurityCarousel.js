import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Shield, Zap, Brain, Terminal } from 'lucide-react';
import './SecurityCarousel.css';

const SecurityCarousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const securityOptions = [
    {
      id: 1,
      title: 'ThreatIntel Guard',
      description: 'Advanced threat intelligence system that monitors and analyzes global security threats in real-time.',
      icon: Shield,
      image: '/images/threatintel.jpg',
      features: ['Real-time Monitoring', 'Global Threat Database', 'Automated Alerts', 'Risk Assessment'],
      color: 'rgba(124, 58, 237, 0.8)'
    },
    {
       id: 2,
      title: 'PhishZipper',
      description: 'Comprehensive phishing protection platform that blocks malicious emails and websites.',
      icon: Zap,
      image: '/images/phishzipper.png',
      features: ['Email Filtering', 'URL Scanning', 'Machine Learning', 'Incident Response'],
      color: 'rgba(124, 58, 237, 0.8)'
    },
    {
       id: 3,
      title: 'AI based SOC',
      description: 'Artificial Intelligence powered Security Operations Center for 24/7 threat detection.',
      icon: Brain,
      image: '/images/siem.png',
      features: ['AI Analytics', '24/7 Monitoring', 'Automated Response', 'Behavioral Analysis'],
      color: 'rgba(124, 58, 237, 0.8)'
    },
    {
       id: 4,
      title: 'Security OS',
      description: 'Hardened operating system designed specifically for maximum security and privacy.',
      icon: Terminal,
      image: '/images/securityos.jpg',
      features: ['Zero Trust Architecture', 'Encrypted Storage', 'Secure Boot', 'Sandboxing'],
      color: 'rgba(124, 58, 237, 0.8)'
    }
  ];

  // Auto-advance carousel
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % securityOptions.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, securityOptions.length]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % securityOptions.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + securityOptions.length) % securityOptions.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="security-carousel">
      <div className="container">
        <motion.div
          className="carousel-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title gradient-text">[ SECURITY_PRODUCTS ]</h2>
          <p className="section-subtitle">
            Advanced security solutions powered by cutting-edge technology
          </p>
        </motion.div>

        <div 
          className="carousel-container"
          onMouseEnter={() => setIsAutoPlaying(false)}
          onMouseLeave={() => setIsAutoPlaying(true)}
        >
          <motion.button
            className="carousel-nav prev"
            onClick={prevSlide}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronLeft />
          </motion.button>

          <div className="carousel-wrapper">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                className="carousel-slide"
                initial={{ opacity: 0, x: 300 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -300 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                <div className="slide-content">
                                    <div className="slide-visual">
                    <motion.div
                      className="product-image-container"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                    >
                      <img
                        src={securityOptions[currentIndex].image}
                        alt={securityOptions[currentIndex].title}
                        className="product-image"
                      />
                    </motion.div>
                  </div>

                  <div className="slide-info">
                    <div className="slide-content-wrapper">
                      

                      <motion.h3
                        className="slide-title"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        {securityOptions[currentIndex].title}
                      </motion.h3>

                      <motion.p
                        className="slide-description"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                      >
                        {securityOptions[currentIndex].description}
                      </motion.p>

                      <motion.div
                        className="slide-features"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5 }}
                      >
                        {securityOptions[currentIndex].features.map((feature, index) => (
                          <motion.span
                            key={index}
                            className="feature-tag"
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.6 + index * 0.1 }}
                            whileHover={{ scale: 1.05 }}
                          >
                            {feature}
                          </motion.span>
                        ))}
                      </motion.div>
                    </div>

                    <motion.button
                      className="slide-cta"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 }}
                      whileHover={{ 
                        scale: 1.05,
                        boxShadow: `0 10px 30px ${securityOptions[currentIndex].color}` 
                      }}
                      whileTap={{ scale: 0.95 }}
                      style={{ borderColor: securityOptions[currentIndex].color }}
                    >
                      Explore Solution
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.button
            className="carousel-nav next"
            onClick={nextSlide}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <ChevronRight />
          </motion.button>
        </div>

        {/* Carousel Indicators */}
        <div className="carousel-indicators">``
          {securityOptions.map((_, index) => (
            <motion.button
              key={index}
              className={`indicator ${index === currentIndex ? 'active' : ''}`}
              onClick={() => goToSlide(index)}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              style={{
                backgroundColor: index === currentIndex ? securityOptions[currentIndex].color : 'rgba(255, 255, 255, 0.3)'
              }}
            />
          ))}
        </div>

        {/* Progress Bar */}
        <div className="carousel-progress">
          <motion.div
            className="progress-bar"
            initial={{ width: 0 }}
            animate={{ width: `${((currentIndex + 1) / securityOptions.length) * 100}%` }}
            transition={{ duration: 0.5 }}
            style={{ backgroundColor: securityOptions[currentIndex].color }}
          />
        </div>
      </div>
    </section>
  );
};

export default SecurityCarousel; 