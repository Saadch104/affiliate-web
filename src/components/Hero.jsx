import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToNext = () => {
    const nextSection = document.getElementById('about');
    nextSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="hero-background">
        <div className="hero-overlay"></div>
        <div className="hero-pattern"></div>
      </div>
      
      <div className="container">
        <div className="hero-content">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 50 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hero-text"
          >
            <h1 className="hero-title">
              Transform Your Financial Future with
              <span className="gradient-text"> Affiliate Marketing</span>
            </h1>
            
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="hero-subtitle"
            >
              Discover the proven strategies that help thousands earn passive income online. 
              Start your journey to financial freedom today.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="hero-cta"
            >
              <button className="btn btn-primary hero-btn" onClick={scrollToNext}>
                Start Your Journey
              </button>
              <button className="btn btn-secondary hero-btn">
                Learn More
              </button>
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.8 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="hero-visual"
          >
            <div className="hero-image">
              <div className="floating-card card-1">
                <div className="card-content">
                  <div className="card-icon">💰</div>
                  <div className="card-text">Passive Income</div>
                </div>
              </div>
              
              <div className="floating-card card-2">
                <div className="card-content">
                  <div className="card-icon">📈</div>
                  <div className="card-text">Growth</div>
                </div>
              </div>
              
              <div className="floating-card card-3">
                <div className="card-content">
                  <div className="card-icon">🌐</div>
                  <div className="card-text">Global Reach</div>
                </div>
              </div>
              
              <div className="hero-circle"></div>
            </div>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isVisible ? 1 : 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="hero-scroll"
          onClick={scrollToNext}
        >
          <ChevronDown className="scroll-icon" />
          <span>Discover More</span>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
