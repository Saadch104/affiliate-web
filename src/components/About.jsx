import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Users, Globe, DollarSign } from 'lucide-react';
import './About.css';

const About = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const stats = [
    { icon: DollarSign, number: '$12B+', label: 'Industry Value' },
    { icon: Users, number: '7M+', label: 'Active Marketers' },
    { icon: Globe, number: '195', label: 'Countries' },
    { icon: TrendingUp, number: '15%', label: 'Annual Growth' }
  ];

  return (
    <section id="about" className="about section" ref={sectionRef}>
      <div className="about-background">
        <div className="about-pattern"></div>
      </div>
      
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 50 }}
          transition={{ duration: 0.8 }}
          className="about-header"
        >
          <h2 className="section-title">What is Affiliate Marketing?</h2>
          <p className="section-subtitle">
            The billion-dollar industry that's changing lives worldwide
          </p>
        </motion.div>

        <div className="about-content">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : -50 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="about-text"
          >
            <div className="about-description">
              <h3>Performance-Based Marketing Revolution</h3>
              <p>
                Affiliate marketing is a performance-based marketing strategy where businesses 
                reward individuals (affiliates) for each customer brought by their marketing efforts. 
                It's a win-win ecosystem that has transformed how companies acquire customers and 
                how entrepreneurs build sustainable income streams.
              </p>
              
              <h4>How It Works</h4>
              <div className="process-steps">
                <div className="step">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h5>Join Programs</h5>
                    <p>Sign up for affiliate programs in your niche</p>
                  </div>
                </div>
                
                <div className="step">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h5>Promote Products</h5>
                    <p>Share products using your unique affiliate links</p>
                  </div>
                </div>
                
                <div className="step">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h5>Earn Commissions</h5>
                    <p>Get paid when people purchase through your links</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : 50 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="about-visual"
          >
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
                  transition={{ duration: 0.6, delay: 0.7 + index * 0.1 }}
                  className="stat-card"
                >
                  <div className="stat-icon">
                    <stat.icon size={32} />
                  </div>
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </motion.div>
              ))}
            </div>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: isVisible ? 1 : 0, scale: isVisible ? 1 : 0.8 }}
              transition={{ duration: 0.8, delay: 1.2 }}
              className="about-image"
            >
              <div className="image-placeholder">
                <div className="image-content">
                  <div className="chart-bars">
                    <div className="bar bar-1"></div>
                    <div className="bar bar-2"></div>
                    <div className="bar bar-3"></div>
                    <div className="bar bar-4"></div>
                  </div>
                  <div className="growth-arrow">📈</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
