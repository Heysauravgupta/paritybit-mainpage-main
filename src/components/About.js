import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Award, Users, Target, Zap } from 'lucide-react';
import './About.css';

const About = () => {
  const achievements = [
    { number: '15+', label: 'Team Experience', icon: Award },
    { number: '50+', label: 'Clients Served', icon: Shield },
    { number: '100%', label: 'Success Rate', icon: Target },
    { number: '24/7', label: 'Support Available', icon: Users }
  ];

  const timeline = [
    {
      year: '2024',
      title: 'Foundation',
      description: 'ParityBit was founded by cybersecurity veterans with a mission to provide enterprise-grade security for businesses of all sizes.'
    },
    {
      year: '2024',
      title: 'First Clients',
      description: 'Successfully onboarded our first enterprise and startup clients, delivering comprehensive security assessments.'
    },
    {
      year: '2024',
      title: 'Service Expansion',
      description: 'Expanded our service portfolio by creating our in-house white label tools ready to deploy.'
    },
    {
      year: '2025',
      title: 'Growth Phase',
      description: 'Scaling our operations to serve more businesses while maintaining our commitment to excellence and personalized service.'
    }
  ];

  const values = [
    {
      icon: Shield,
      title: 'Security First',
      description: 'Every decision we make prioritizes the security and protection of our clients\' digital assets.'
    },
    {
      icon: Zap,
      title: 'Innovation',
      description: 'We stay ahead of emerging threats with cutting-edge technology and proactive solutions.'
    },
    {
      icon: Users,
      title: 'Trust',
      description: 'Building lasting partnerships through transparency, reliability, and proven expertise.'
    }
  ];

  return (
    <section id="about" className="about">
      <div className="container">
        {/* Header */}
        <motion.div
          className="about-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title gradient-text">[ SYSTEM_INFORMATION ]</h2>
          <p className="section-subtitle">
            Leading cybersecurity experts dedicated to protecting your digital future
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="about-content">
          {/* Story Section */}
          <motion.div
            className="about-story"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="story-title">Our Mission</h3>
            <p className="story-text">
              At ParityBit, we believe that robust cybersecurity should be accessible to every organization, 
              regardless of size. Founded by industry veterans with decades of combined experience, we bring 
              enterprise-level security expertise to businesses ready to take their protection seriously.
            </p>
            <p className="story-text">
              We combine proven methodologies with modern security practices to deliver comprehensive 
              solutions that protect what matters most to your business. From emerging startups to 
              established enterprises, we provide tailored security strategies that grow with you.
            </p>
          </motion.div>

          {/* Achievements Grid */}
          <motion.div
            className="achievements-grid"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                className="achievement-card"
                whileHover={{ scale: 1.05, y: -5 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="achievement-icon"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: index * 0.1 + 0.5, type: "spring" }}
                  viewport={{ once: true }}
                >
                  <achievement.icon />
                </motion.div>
                <motion.div
                  className="achievement-number"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.1 + 0.7 }}
                  viewport={{ once: true }}
                >
                  {achievement.number}
                </motion.div>
                <p className="achievement-label">{achievement.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Timeline Section */}
        <motion.div
          className="timeline-section"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="timeline-title">Our Journey</h3>
          <div className="timeline">
            {timeline.map((item, index) => (
              <motion.div
                key={index}
                className="timeline-item"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="timeline-content">
                  <motion.div
                    className="timeline-year"
                    whileHover={{ scale: 1.1 }}
                  >
                    {item.year}
                  </motion.div>
                  <h4 className="timeline-event-title">{item.title}</h4>
                  <p className="timeline-description">{item.description}</p>
                </div>
                <motion.div
                  className="timeline-dot"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: index * 0.2 + 0.3, type: "spring" }}
                  viewport={{ once: true }}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Values Section */}
        <motion.div
          className="values-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="values-title">Our Values</h3>
          <div className="values-grid">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="value-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <motion.div
                  className="value-icon"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <value.icon />
                </motion.div>
                <h4 className="value-title">{value.title}</h4>
                <p className="value-description">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          className="about-cta"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="cta-title">Ready to Secure Your Business?</h3>
          <p className="cta-description">
            Join our growing community of businesses who trust ParityBit with their cybersecurity needs.
          </p>
          <motion.button
            className="cta-button"
            whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(139, 92, 246, 0.4)" }}
            whileTap={{ scale: 0.95 }}
          >
            Start Your Security Assessment
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default About; 