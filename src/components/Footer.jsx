import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube, Linkedin, ExternalLink } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  const socialLinks = [
    {
      name: 'Facebook',
      icon: Facebook,
      url: 'https://facebook.com/affiliatemarketing',
      color: '#1877f2'
    },
    {
      name: 'Instagram',
      icon: Instagram,
      url: 'https://instagram.com/affiliatemarketing',
      color: '#e4405f'
    },
    {
      name: 'Twitter',
      icon: Twitter,
      url: 'https://twitter.com/affiliatemarketing',
      color: '#1da1f2'
    },
    {
      name: 'YouTube',
      icon: Youtube,
      url: 'https://youtube.com/affiliatemarketing',
      color: '#ff0000'
    },
    {
      name: 'LinkedIn',
      icon: Linkedin,
      url: 'https://linkedin.com/company/affiliatemarketing',
      color: '#0077b5'
    }
  ];

  const footerLinks = [
    {
      title: 'Learn',
      links: [
        { name: 'Getting Started', url: '#about' },
        { name: 'How It Works', url: '#how-it-works' },
        { name: 'Success Stories', url: '#success' },
        { name: 'Resources', url: '#resources' }
      ]
    },
    {
      title: 'Tools',
      links: [
        { name: 'Course Platform', url: '#courses' },
        { name: 'Marketing Suite', url: '#marketing' },
        { name: 'SEO Tools', url: '#seo' },
        { name: 'Analytics', url: '#analytics' }
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'Help Center', url: '#help' },
        { name: 'Contact Us', url: '#contact' },
        { name: 'FAQ', url: '#faq' },
        { name: 'Community', url: '#community' }
      ]
    },
    {
      title: 'Legal',
      links: [
        { name: 'Privacy Policy', url: '#privacy' },
        { name: 'Terms of Service', url: '#terms' },
        { name: 'Affiliate Disclosure', url: '#disclosure' },
        { name: 'Cookies', url: '#cookies' }
      ]
    }
  ];

  const handleSocialClick = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-background">
        <div className="footer-pattern"></div>
      </div>
      
      <div className="container">
        <div className="footer-content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="footer-brand"
          >
            <div className="brand-logo">
              <div className="logo-icon">💰</div>
              <h3>AffiliateSuccess</h3>
            </div>
            <p className="brand-description">
              Your ultimate guide to building a successful affiliate marketing business. 
              Learn proven strategies, access premium tools, and join a community of successful marketers.
            </p>
            
            <div className="contact-info">
              <div className="contact-item">
                <Mail size={16} />
                <span>hello@affiliatesuccess.com</span>
              </div>
              <div className="contact-item">
                <Phone size={16} />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="contact-item">
                <MapPin size={16} />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </motion.div>

          <div className="footer-links">
            {footerLinks.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 + index * 0.1 }}
                viewport={{ once: true }}
                className="footer-section"
              >
                <h4 className="section-title">{section.title}</h4>
                <ul className="section-links">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a href={link.url} className="footer-link">
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="footer-newsletter"
          >
            <h4>Stay Updated</h4>
            <p>Get the latest affiliate marketing tips and strategies delivered to your inbox.</p>
            
            <form className="newsletter-form">
              <input
                type="email"
                placeholder="Enter your email"
                className="newsletter-input"
              />
              <button type="submit" className="newsletter-btn">
                Subscribe
                <ExternalLink size={16} />
              </button>
            </form>
            
            <div className="social-links">
              <h5>Follow Us</h5>
              <div className="social-icons">
                {socialLinks.map((social, index) => (
                  <motion.button
                    key={index}
                    className="social-icon"
                    style={{ '--social-color': social.color }}
                    onClick={() => handleSocialClick(social.url)}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    title={social.name}
                  >
                    <social.icon size={20} />
                  </motion.button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          viewport={{ once: true }}
          className="footer-bottom"
        >
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>&copy; 2024 AffiliateSuccess. All rights reserved.</p>
            </div>
            
            <div className="footer-actions">
              <button className="back-to-top" onClick={scrollToTop}>
                Back to Top ↑
              </button>
            </div>
          </div>
          
          <div className="footer-disclaimer">
            <p>
              <strong>Disclaimer:</strong> Results may vary. Success in affiliate marketing requires dedication, 
              learning, and consistent effort. Past performance does not guarantee future results.
            </p>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
