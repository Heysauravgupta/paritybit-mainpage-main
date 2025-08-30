import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Shield } from 'lucide-react';
import './Contact.css';

// +++ FAQ DATA AND COMPONENT LOGIC (ADDED HERE) +++
const faqData = [
  {
    question: "What is the first step to get started?",
    answer: "The first step is to fill out the contact form with your project details. We'll review it and get back to you within 24 hours to schedule a free, no-obligation consultation to discuss your specific needs."
  },
  {
    question: "How long does a typical security audit take?",
    answer: "The duration of a security audit varies depending on the scope and complexity of your systems. A small website audit might take a few days, while a comprehensive enterprise-level assessment could take several weeks. We provide a detailed timeline after our initial consultation."
  },
  {
    question: "Do you offer ongoing security support?",
    answer: "Yes, we offer monthly and annual retainer packages for ongoing security monitoring, incident response, and continuous vulnerability management to ensure your digital assets remain protected long-term."
  },
  {
    question: "Are your penetration testing methods safe?",
    answer: "Absolutely. All our penetration tests are conducted in a controlled and safe manner by certified ethical hackers. We follow strict protocols to ensure no disruption to your live services while identifying vulnerabilities."
  }
];

// Reusable component for each FAQ item
const FaqItem = ({ item, index, isOpen, toggleFaq }) => {
  return (
    <div className={`faq-item ${isOpen ? 'active' : ''}`}>
      <button className="faq-question" onClick={() => toggleFaq(index)}>
        {item.question}
      </button>
      <div className="faq-answer">
        <p>{item.answer}</p>
      </div>
    </div>
  );
};
// +++ END OF ADDED LOGIC +++

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: ''
  });

  // +++ ADDED FAQ STATE HERE +++
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
  };

  // +++ ADDED FAQ TOGGLE FUNCTION HERE +++
  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  const services = [
    'Penetration Testing',
    'Security Audit',
    'Incident Response',
    'Security Training',
    'Network Security',
    'Data Protection',
    'Compliance Consulting',
    'Other'
  ];

  return (
    <section id="contact" className="contact">
      <div className="container">
        <motion.div
          className="contact-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          
        {/* +++ FAQ SECTION ADDED HERE +++ */}
        <motion.div
          className="faq-section"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title gradient-text">[ FREQUENTLY_ASKED_QUESTIONS ]</h2>
          <div className="faq-container">
            {faqData.map((item, index) => (
              <FaqItem
                key={index}
                index={index}
                item={item}
                isOpen={openFaqIndex === index}
                toggleFaq={toggleFaq}
              />
            ))}
          </div>
        </motion.div>


        {/* +++ END OF FAQ SECTION +++ */}
          <h2 className="section-title gradient-text">[ ESTABLISH_CONNECTION ]</h2>
          <p className="section-subtitle">
            Ready to secure your business? Let's discuss your cybersecurity needs.
          </p>
        </motion.div>

        <div className="contact-content">
          {/* Contact Form */}
          <motion.div
            className="contact-form-section"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="form-container">
              <motion.div
                className="form-header"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                viewport={{ once: true }}
              >
                <Shield className="form-icon" />
                <h3 className="form-title">Start Your Security Assessment</h3>
                <p className="form-subtitle">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </motion.div>

              <motion.form
                className="contact-form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                viewport={{ once: true }}
              >
                <div className="form-row">
                  <motion.div
                    className="form-group"
                    whileFocus={{ scale: 1.02 }}
                  >
                    <input
                      type="text"
                      name="name"
                      placeholder="Your Name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="form-input"
                    />
                  </motion.div>
                  
                  <motion.div
                    className="form-group"
                    whileFocus={{ scale: 1.02 }}
                  >
                    <input
                      type="email"
                      name="email"
                      placeholder="Email Address"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="form-input"
                    />
                  </motion.div>
                </div>

                <div className="form-row">
                  <motion.div
                    className="form-group"
                    whileFocus={{ scale: 1.02 }}
                  >
                    <input
                      type="text"
                      name="company"
                      placeholder="Company Name"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="form-input"
                    />
                  </motion.div>
                  
                  <motion.div
                    className="form-group"
                    whileFocus={{ scale: 1.02 }}
                  >
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="form-select"
                      required
                    >
                      <option value="">Select Service</option>
                      {services.map((service, index) => (
                        <option key={index} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </motion.div>
                </div>

                <motion.div
                  className="form-group"
                  whileFocus={{ scale: 1.02 }}
                >
                  <textarea
                    name="message"
                    placeholder="Tell us about your security needs..."
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="5"
                    className="form-textarea"
                    required
                  />
                </motion.div>

                <motion.button
                  type="submit"
                  className="submit-button"
                  whileHover={{ scale: 1.05, boxShadow: "0 10px 30px rgba(139, 92, 246, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                >
                  Send Message
                  <Send className="submit-icon" />
                </motion.button>
              </motion.form>
            </div>
          </motion.div>
        </div>

        
      </div>
    </section>
  );
};

export default Contact;