import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Shield, Star, TrendingUp } from 'lucide-react';
import './AffiliateLinks.css';

const AffiliateLinks = () => {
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

  // ✅ Final referral link (applies to all 4 buttons)
  const referralLink = "https://afflat3e1.com/trk/lnk/8F0397DF-F892-4DD4-945E-0114609A1B68/?o=29678&c=918277&a=720551&k=8361B48BFB47225BFAF7BBA8D73C529C&l=33293";

  const affiliatePrograms = [
    {
      title: 'Professional Course Platform',
      description: 'Learn from industry experts with comprehensive courses on digital marketing, affiliate strategies, and business growth.',
      features: ['500+ Expert-led Courses', 'Lifetime Access', 'Certificate of Completion', '30-Day Money Back'],
      rating: 4.9,
      price: '$197',
      originalPrice: '$497',
      badge: 'Most Popular',
      color: '#667eea'
    },
    {
      title: 'Marketing Automation Suite',
      description: 'All-in-one platform for email marketing, landing pages, and affiliate tracking. Perfect for scaling your business.',
      features: ['Email Automation', 'Landing Page Builder', 'Analytics Dashboard', 'A/B Testing'],
      rating: 4.8,
      price: '$97/month',
      originalPrice: '$197/month',
      badge: 'Best Value',
      color: '#764ba2'
    },
    {
      title: 'SEO & Content Tools',
      description: 'Boost your content marketing with professional SEO tools, keyword research, and content optimization.',
      features: ['Keyword Research', 'Content Optimization', 'Competitor Analysis', 'Rank Tracking'],
      rating: 4.7,
      price: '$79/month',
      originalPrice: '$149/month',
      badge: 'Trending',
      color: '#ff6b6b'
    },
    {
      title: 'Affiliate Network Access',
      description: 'Get exclusive access to high-paying affiliate programs and connect with premium brands in your niche.',
      features: ['Premium Programs', 'High Commissions', 'Dedicated Support', 'Monthly Payouts'],
      rating: 4.6,
      price: '$47/month',
      originalPrice: '$97/month',
      badge: 'Exclusive',
      color: '#ffa500'
    }
  ];

  return (
    <section className="affiliate-links section" ref={sectionRef}>
      <div className="affiliate-links-background">
        <div className="affiliate-links-pattern"></div>
      </div>
      
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 50 }}
          transition={{ duration: 0.8 }}
          className="affiliate-links-header"
        >
          <h2 className="section-title">Recommended Tools & Resources</h2>
          <p className="section-subtitle">
            Hand-picked tools and courses to accelerate your affiliate marketing success
          </p>
          <div className="security-badge">
            <Shield size={20} />
            <span>All links are secure</span>
          </div>
        </motion.div>

        <div className="affiliate-grid">
          {affiliatePrograms.map((program, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 50 }}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="affiliate-card"
              style={{ '--accent-color': program.color }}
            >
              <div className="card-header">
                <div className="card-badge" style={{ backgroundColor: program.color }}>
                  {program.badge}
                </div>
                <div className="card-rating">
                  <Star size={16} />
                  <span>{program.rating}</span>
                </div>
              </div>

              <div className="card-content">
                <h3 className="card-title">{program.title}</h3>
                <p className="card-description">{program.description}</p>

                <div className="card-features">
                  {program.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="feature-item">
                      <div className="feature-icon">✓</div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="card-pricing">
                  <div className="price-current">{program.price}</div>
                  <div className="price-original">{program.originalPrice}</div>
                  <div className="price-save">
                    Save {Math.round((1 - parseInt(program.price.replace(/\D/g, '')) / parseInt(program.originalPrice.replace(/\D/g, ''))) * 100)}%
                  </div>
                </div>
              </div>

              <div className="card-footer">
                <a
                  href={referralLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="affiliate-btn"
                >
                  <span>Get Started</span>
                  <ExternalLink size={18} />
                </a>
                <div className="security-info">
                  <Shield size={14} />
                  <span>Secure Link</span>
                </div>
              </div>

              <div className="card-glow"></div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 30 }}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="affiliate-disclaimer"
        >
          <div className="disclaimer-content">
            <h4>Affiliate Disclosure</h4>
            <p>
              This page contains affiliate links. When you click on these links and make a purchase, 
              we may earn a commission at no additional cost to you. We only recommend products and 
              services that we genuinely believe will add value to your affiliate marketing journey. 
              Your support helps us continue creating valuable content.
            </p>
            <div className="disclaimer-features">
              <div className="disclaimer-feature">
                <TrendingUp size={16} />
                <span>Honest Reviews</span>
              </div>
              <div className="disclaimer-feature">
                <Shield size={16} />
                <span>Secure Links</span>
              </div>
              <div className="disclaimer-feature">
                <Star size={16} />
                <span>Quality Guaranteed</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AffiliateLinks;
