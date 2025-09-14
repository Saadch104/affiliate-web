import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Users, Share, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';
import './HowItWorks.css';

const HowItWorks = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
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

  useEffect(() => {
    if (isVisible) {
      const interval = setInterval(() => {
        setActiveStep((prev) => (prev + 1) % 4);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isVisible]);

  const steps = [
    {
      icon: Search,
      title: 'Find Your Niche',
      description: 'Research profitable niches and select products that align with your interests and audience.',
      details: [
        'Market research and analysis',
        'Competition assessment',
        'Audience identification',
        'Product selection criteria'
      ]
    },
    {
      icon: Users,
      title: 'Join Programs',
      description: 'Sign up for affiliate programs and get approved to promote their products.',
      details: [
        'Application process',
        'Program requirements',
        'Commission structures',
        'Marketing materials'
      ]
    },
    {
      icon: Share,
      title: 'Create Content',
      description: 'Develop engaging content that naturally incorporates your affiliate links.',
      details: [
        'Blog posts and articles',
        'Video content creation',
        'Social media campaigns',
        'Email marketing'
      ]
    },
    {
      icon: TrendingUp,
      title: 'Earn & Scale',
      description: 'Track performance, optimize campaigns, and scale successful strategies.',
      details: [
        'Performance analytics',
        'Conversion optimization',
        'Revenue tracking',
        'Strategy scaling'
      ]
    }
  ];

  return (
    <section className="how-it-works section" ref={sectionRef}>
      <div className="how-it-works-background">
        <div className="how-it-works-pattern"></div>
      </div>
      
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 50 }}
          transition={{ duration: 0.8 }}
          className="how-it-works-header"
        >
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">
            Follow these simple steps to start your affiliate marketing journey
          </p>
        </motion.div>

        <div className="steps-container">
          <div className="steps-timeline">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : -50 }}
                transition={{ duration: 0.6, delay: 0.2 + index * 0.2 }}
                className={`step-item ${activeStep === index ? 'active' : ''}`}
                onClick={() => setActiveStep(index)}
              >
                <div className="step-icon">
                  <step.icon size={24} />
                </div>
                <div className="step-content">
                  <h3 className="step-title">{step.title}</h3>
                  <p className="step-description">{step.description}</p>
                </div>
                <div className="step-number">{index + 1}</div>
                {index < steps.length - 1 && (
                  <div className="step-connector">
                    <ArrowRight size={20} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: isVisible ? 1 : 0, x: isVisible ? 0 : 50 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="step-details"
          >
            <div className="step-details-content">
              <div className="details-header">
                <div className="details-icon">
                  {React.createElement(steps[activeStep].icon, { size: 48 })}
                </div>
                <h3>{steps[activeStep].title}</h3>
              </div>
              
              <p className="details-description">
                {steps[activeStep].description}
              </p>
              
              <div className="details-list">
                <h4>What you'll learn:</h4>
                <ul>
                  {steps[activeStep].details.map((detail, index) => (
                    <li key={index}>
                      <CheckCircle size={16} />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="step-progress">
                <div className="progress-bar">
                  <div 
                    className="progress-fill"
                    style={{ width: `${((activeStep + 1) / steps.length) * 100}%` }}
                  ></div>
                </div>
                <span className="progress-text">
                  Step {activeStep + 1} of {steps.length}
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
          transition={{ duration: 0.8, delay: 1.2 }}
          className="success-story"
        >
          <div className="story-content">
            <div className="story-quote">
              <blockquote>
                "I went from zero to $5,000/month in affiliate commissions in just 8 months. 
                The key was following the proven system and staying consistent."
              </blockquote>
              <div className="story-author">
                <div className="author-info">
                  <h4>Sarah Johnson</h4>
                  <span>Digital Marketing Expert</span>
                </div>
              </div>
            </div>
            
            <div className="story-metrics">
              <div className="story-metric">
                <div className="metric-number">$5K+</div>
                <div className="metric-label">Monthly Revenue</div>
              </div>
              <div className="story-metric">
                <div className="metric-number">8</div>
                <div className="metric-label">Months to Success</div>
              </div>
              <div className="story-metric">
                <div className="metric-number">15+</div>
                <div className="metric-label">Programs Joined</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorks;
