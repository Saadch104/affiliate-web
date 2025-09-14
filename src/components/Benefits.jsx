import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Home, TrendingUp, Zap, Shield, Target } from 'lucide-react';
import './Benefits.css';

const Benefits = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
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

  const benefits = [
    {
      icon: Clock,
      title: 'Passive Income',
      description: 'Earn money while you sleep. Once set up, your affiliate links can generate income 24/7.',
      color: '#667eea'
    },
    {
      icon: Home,
      title: 'Work From Anywhere',
      description: 'All you need is a laptop and internet connection. Work from home, cafés, or beaches.',
      color: '#764ba2'
    },
    {
      icon: TrendingUp,
      title: 'Scalable Income',
      description: 'No ceiling on earnings. Scale your efforts and multiply your income potential.',
      color: '#ff6b6b'
    },
    {
      icon: Zap,
      title: 'Low Startup Costs',
      description: 'Start with minimal investment. No inventory, no customer service, no overhead.',
      color: '#ffa500'
    },
    {
      icon: Shield,
      title: 'Risk-Free',
      description: 'No financial risk. You only get paid when you successfully generate sales.',
      color: '#4ecdc4'
    },
    {
      icon: Target,
      title: 'Choose Your Niche',
      description: 'Promote products you\'re passionate about in niches that interest you.',
      color: '#45b7d1'
    }
  ];

  return (
    <section className="benefits section" ref={sectionRef}>
      <div className="benefits-background">
        <div className="benefits-pattern"></div>
      </div>
      
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 50 }}
          transition={{ duration: 0.8 }}
          className="benefits-header"
        >
          <h2 className="section-title">Why Choose Affiliate Marketing?</h2>
          <p className="section-subtitle">
            Discover the advantages that make affiliate marketing the perfect business model
          </p>
        </motion.div>

        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 50 }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="benefit-card"
              style={{ '--accent-color': benefit.color }}
            >
              <div className="benefit-icon">
                <benefit.icon size={32} />
              </div>
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-description">{benefit.description}</p>
              <div className="benefit-glow"></div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="benefits-cta"
        >
          <div className="cta-content">
            <h3>Ready to Start Your Journey?</h3>
            <p>Join thousands of successful affiliate marketers who have transformed their lives</p>
            <button className="btn btn-primary cta-btn">
              Get Started Today
            </button>
          </div>
          
          <div className="cta-visual">
            <div className="success-metrics">
              <div className="metric">
                <div className="metric-value">$2,847</div>
                <div className="metric-label">Avg. Monthly Income</div>
              </div>
              <div className="metric">
                <div className="metric-value">6 months</div>
                <div className="metric-label">To Profitability</div>
              </div>
              <div className="metric">
                <div className="metric-value">94%</div>
                <div className="metric-label">Success Rate</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Benefits;
