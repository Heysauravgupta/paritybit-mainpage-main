import React from 'react';
import { motion } from 'framer-motion';
import { 
  Shield, 
  Eye, 
  Zap, 
  AlertTriangle, 
  Users,
  Network,
  Database
} from 'lucide-react';
import './Services.css';

const Services = () => {
  const services = [
    {
      icon: Shield,
      title: 'Penetration Testing',
      description: 'Comprehensive security assessments to identify vulnerabilities before attackers do.',
      features: ['Network Testing', 'Web App Testing', 'Mobile App Testing', 'API Security']
    },
    {
      icon: Eye,
      title: 'Security Audits',
      description: 'Thorough evaluation of your security posture and compliance requirements.',
      features: ['ISO 27001', 'SOC 2', 'GDPR Compliance', 'Risk Assessment']
    },
    {
      icon: AlertTriangle,
      title: 'Incident Response',
      description: '24/7 rapid response to security incidents and breach containment.',
      features: ['Forensics', 'Malware Analysis', 'Recovery Planning', 'Evidence Collection']
    },
    {
      icon: Users,
      title: 'Security Training',
      description: 'Comprehensive security awareness training for your entire organization.',
      features: ['Phishing Simulation', 'Best Practices', 'Compliance Training', 'Custom Programs']
    },
    {
      icon: Network,
      title: 'Network Security',
      description: 'Advanced network monitoring and protection against sophisticated threats.',
      features: ['Firewall Management', 'IDS/IPS', 'Network Monitoring', 'Zero Trust']
    },
    {
      icon: Database,
      title: 'Data Protection',
      description: 'Secure your most valuable asset with enterprise-grade data protection.',
      features: ['Encryption', 'DLP Solutions', 'Backup Security', 'Access Control']
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <section id="services" className="services">
      <div className="container">
        <motion.div
          className="services-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title gradient-text">[ SECURITY_PROTOCOLS ]</h2>
          <p className="section-subtitle">
            Comprehensive cybersecurity solutions tailored for modern businesses
          </p>
        </motion.div>

        <motion.div
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="service-card"
              variants={cardVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
            >
              <div className="card-content">
                <motion.div
                  className="service-icon"
                  whileHover={{ 
                    rotate: 360,
                    transition: { duration: 0.6 }
                  }}
                >
                  <service.icon />
                </motion.div>
                
                <h3 className="service-title">{service.title}</h3>
                <p className="service-description">{service.description}</p>
                
                <ul className="service-features">
                  {service.features.map((feature, featureIndex) => (
                    <motion.li
                      key={featureIndex}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: featureIndex * 0.1 + 0.3 }}
                      viewport={{ once: true }}
                    >
                      <Zap className="feature-icon" />
                      {feature}
                    </motion.li>
                  ))}
                </ul>
              </div>
              
              <div className="card-glow"></div>
            </motion.div>
          ))}
        </motion.div>

        {/* Security Stats Visualization */}
        <motion.div
          className="security-stats"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <div className="stats-grid">
            <motion.div
              className="stat-item"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="stat-number"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring" }}
                viewport={{ once: true }}
              >
                100%
              </motion.div>
              <p className="stat-label">Client Satisfaction</p>
            </motion.div>
            
            <motion.div
              className="stat-item"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="stat-number"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.7, type: "spring" }}
                viewport={{ once: true }}
              >
                50+
              </motion.div>
              <p className="stat-label">Clients Served</p>
            </motion.div>
            
            <motion.div
              className="stat-item"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="stat-number"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 0.9, type: "spring" }}
                viewport={{ once: true }}
              >
                24/7
              </motion.div>
              <p className="stat-label">Monitoring</p>
            </motion.div>
            
            <motion.div
              className="stat-item"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                className="stat-number"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ delay: 1.1, type: "spring" }}
                viewport={{ once: true }}
              >
                &lt;15min
              </motion.div>
              <p className="stat-label">Response Time</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Services; 