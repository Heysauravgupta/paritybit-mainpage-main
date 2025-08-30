// Comprehensive RAG System for ParityBit Security Chatbot

class ComprehensiveRAGSystem {
  constructor() {
    this.companyData = this.loadCompanyData();
  }

  loadCompanyData() {
    return {
      'malware_analysis': {
        service: 'Malware Analysis',
        category: 'Incident Response',
        description: 'Our malware analysis services are part of our Incident Response offering. We perform deep forensic analysis of malicious software to understand attack vectors, identify indicators of compromise, and develop appropriate countermeasures.',
        process: [
          'Static analysis of malware samples',
          'Dynamic analysis in controlled environments', 
          'Behavioral analysis and impact assessment',
          'Reverse engineering when necessary',
          'IOC (Indicators of Compromise) development',
          'Threat attribution and campaign tracking'
        ],
        tools: 'We use advanced analysis tools and sandboxes to safely examine malware without risking your production environment.',
        response_time: 'Less than 15 minutes for critical incidents'
      },
      'digital_forensics': {
        service: 'Digital Forensics',
        category: 'Incident Response',
        description: 'Digital forensics is a key component of our Incident Response services. We preserve, collect, analyze, and present digital evidence in a legally sound manner.',
        capabilities: [
          'Disk and memory forensics',
          'Network traffic analysis',
          'Timeline reconstruction',
          'Evidence preservation and chain of custody',
          'Legal compliance and court-ready reports'
        ],
        approach: 'We follow industry-standard forensic procedures to ensure evidence integrity and legal admissibility.',
        response_time: 'Less than 15 minutes for critical incidents'
      },
      'threat_hunting': {
        service: 'Threat Hunting',
        description: 'Proactive threat hunting services to identify advanced persistent threats and hidden malware in your environment.',
        approach: [
          'Hypothesis-driven investigations',
          'Behavioral analysis of network traffic',
          'Endpoint detection and response',
          'Threat intelligence correlation'
        ]
      },
      'services': {
        list: [
          {
            name: 'Penetration Testing',
            description: 'Comprehensive security assessments to identify vulnerabilities before attackers do',
            features: ['Network Testing', 'Web Application Testing', 'Mobile Application Testing', 'API Security Testing']
          },
          {
            name: 'Security Audits', 
            description: 'Thorough evaluation of your security posture and compliance requirements',
            features: ['ISO 27001 Compliance', 'SOC 2 Assessments', 'GDPR Compliance', 'Risk Assessment']
          },
          {
            name: 'Incident Response',
            description: '24/7 rapid response to security incidents and breach containment',
            features: ['Forensics Analysis', 'Malware Analysis', 'Recovery Planning', 'Evidence Collection']
          },
          {
            name: 'Security Training',
            description: 'Comprehensive security awareness training for your entire organization',
            features: ['Phishing Simulation', 'Security Best Practices', 'Compliance Training', 'Custom Programs']
          },
          {
            name: 'Network Security',
            description: 'Advanced network monitoring and protection against sophisticated threats',
            features: ['Firewall Management', 'IDS/IPS Systems', 'Network Monitoring', 'Zero Trust Architecture']
          },
          {
            name: 'Data Protection',
            description: 'Secure your most valuable asset with enterprise-grade data protection',
            features: ['Encryption Solutions', 'DLP (Data Loss Prevention)', 'Backup Security', 'Access Control']
          }
        ]
      },
      'products': {
        list: [
          {
            name: 'ThreatIntel Guard',
            description: 'Advanced threat intelligence system that monitors and analyzes global security threats in real-time',
            features: ['Real-time Monitoring', 'Global Threat Database', 'Automated Alerts', 'Risk Assessment']
          },
          {
            name: 'PhishZipper', 
            description: 'Comprehensive phishing protection platform that blocks malicious emails and websites',
            features: ['Email Filtering', 'URL Scanning', 'Machine Learning Detection', 'Incident Response']
          },
          {
            name: 'AI-based SOC',
            description: 'Artificial Intelligence powered Security Operations Center for 24/7 threat detection',
            features: ['AI Analytics', '24/7 Monitoring', 'Automated Response', 'Behavioral Analysis']
          },
          {
            name: 'Security OS',
            description: 'Hardened operating system designed specifically for maximum security and privacy',
            features: ['Zero Trust Architecture', 'Encrypted Storage', 'Secure Boot', 'Application Sandboxing']
          }
        ]
      },
      'careers': {
        positions: [
          {
            title: 'Backend Engineering Intern',
            department: 'Engineering',
            location: 'Remote / Hybrid',
            link: 'https://forms.gle/MkDwWHHMRRw62hkk9'
          },
          {
            title: 'Frontend Developer UI/UX Intern',
            department: 'Design & Development', 
            location: 'Remote / Hybrid',
            link: 'https://forms.gle/iqjeSazLbGE95Yu88'
          },
          {
            title: 'DevOps & Deployment Intern',
            department: 'Infrastructure',
            location: 'Remote / Hybrid',
            link: 'https://forms.gle/Dgq8x4cHd5A57m7F9'
          },
          {
            title: 'Security Analyst Intern',
            department: 'Cybersecurity',
            location: 'Remote / Hybrid',
            link: 'https://forms.gle/RZs67TXjZnBCK5hR7'
          }
        ]
      },
      'contact': {
        email: 'security@paritybit.com',
        phone: '+1 (555) 123-SECURE',
        locations: ['India', 'Dubai', 'Canada'],
        response_time: 'Less than 15 minutes for critical incidents',
        availability: '24/7 monitoring and support'
      },
      'company': {
        name: 'ParityBit Security',
        founded: '2024',
        locations: ['India', 'Dubai', 'Canada'],
        mission: 'To make robust cybersecurity accessible to every organization, delivering tailored security strategies that grow with your business.',
        values: ['Security First', 'Innovation', 'Trust'],
        track_record: {
          'client_satisfaction': '100%',
          'clients_served': '50+',
          'team_experience': '15+ Years',
          'availability': '24/7'
        }
      }
    };
  }

  findRelevantInfo(query) {
    const lowerQuery = query.toLowerCase();
    
    // Check for specific malware analysis queries
    if (this.containsKeywords(lowerQuery, ['malware', 'malware analysis', 'reverse engineering'])) {
      return this.formatMalwareAnalysisResponse();
    }
    
    // Check for digital forensics queries
    if (this.containsKeywords(lowerQuery, ['forensics', 'digital forensics', 'forensic investigation', 'evidence', 'investigation'])) {
      return this.formatDigitalForensicsResponse();
    }
    
    // Check for threat hunting queries
    if (this.containsKeywords(lowerQuery, ['threat hunting', 'threat hunt', 'hunting', 'advanced threats', 'persistent threats'])) {
      return this.formatThreatHuntingResponse();
    }
    
    // Check for service queries
    if (this.containsKeywords(lowerQuery, ['services', 'service', 'what do you offer', 'offerings', 'penetration testing', 'security audit', 'incident response'])) {
      return this.formatServicesResponse();
    }
    
    // Check for product queries  
    if (this.containsKeywords(lowerQuery, ['products', 'product', 'tools', 'solutions', 'threatintel', 'phishzipper', 'soc', 'security os'])) {
      return this.formatProductsResponse();
    }
    
    // Check for career queries
    if (this.containsKeywords(lowerQuery, ['careers', 'jobs', 'job', 'roles', 'positions', 'internship', 'hiring', 'work', 'employment', 'openings'])) {
      return this.formatCareersResponse();
    }
    
    // Check for contact queries
    if (this.containsKeywords(lowerQuery, ['contact', 'phone', 'email', 'location', 'office', 'reach', 'call', 'where are you', 'address'])) {
      return this.formatContactResponse();
    }
    
    // Check for company queries
    if (this.containsKeywords(lowerQuery, ['about', 'company', 'paritybit', 'mission', 'founded', 'overview', 'who are you', 'what is paritybit'])) {
      return this.formatCompanyResponse();
    }
    
    return null;
  }

  containsKeywords(query, keywords) {
    return keywords.some(keyword => query.includes(keyword));
  }

  formatMalwareAnalysisResponse() {
    const data = this.companyData.malware_analysis;
    return `Malware Analysis Services

Yes, we provide comprehensive malware analysis as part of our Incident Response services.

What we do:
${data.description}

Our Process:
${data.process.map(step => `• ${step}`).join('\n')}

Tools & Safety: ${data.tools}

Response Time: ${data.response_time}
Contact: +1 (555) 123-SECURE for immediate assistance`;
  }

  formatDigitalForensicsResponse() {
    const data = this.companyData.digital_forensics;
    return `Digital Forensics Services

Yes, we provide comprehensive digital forensics as part of our Incident Response services.

What we do:
${data.description}

Our Capabilities:
${data.capabilities.map(capability => `• ${capability}`).join('\n')}

Our Approach: ${data.approach}

Response Time: ${data.response_time}
Contact: +1 (555) 123-SECURE for immediate assistance`;
  }

  formatThreatHuntingResponse() {
    const data = this.companyData.threat_hunting;
    return `Threat Hunting Services

Yes, we provide proactive threat hunting services to identify advanced threats in your environment.

What we do:
${data.description}

Our Approach:
${data.approach.map(approach => `• ${approach}`).join('\n')}

Contact: +1 (555) 123-SECURE for immediate assistance`;
  }

  formatServicesResponse() {
    const services = this.companyData.services.list;
    return `Our Security Services

${services.map(service => 
      `${service.name}
${service.description}
Features: ${service.features.join(', ')}`
    ).join('\n\n')}

Track Record: 100% Client Satisfaction | 24/7 Support`;
  }

  formatProductsResponse() {
    const products = this.companyData.products.list;
    return `Our Security Products

${products.map(product =>
      `${product.name}
${product.description}
Key Features: ${product.features.join(', ')}`
    ).join('\n\n')}`;
  }

  formatCareersResponse() {
    const positions = this.companyData.careers.positions;
    return `Career Opportunities at ParityBit Security

${positions.map(position =>
      `${position.title}
Department: ${position.department}
Location: ${position.location}
Apply: ${position.link}`
    ).join('\n\n')}

All positions are Remote/Hybrid!`;
  }

  formatContactResponse() {
    const contact = this.companyData.contact;
    return `Contact ParityBit Security

Email: ${contact.email}
Phone: ${contact.phone} (24/7 emergency response)
Office Locations: ${contact.locations.join(', ')}
Response Time: ${contact.response_time}
Availability: ${contact.availability}`;
  }

  formatCompanyResponse() {
    const company = this.companyData.company;
    return `About ParityBit Security

Founded: ${company.founded}
Global Presence: ${company.locations.join(', ')}

Mission: ${company.mission}

Our Values: ${company.values.join(' • ')}

Track Record:
• ${company.track_record.client_satisfaction} Client Satisfaction
• ${company.track_record.clients_served} Clients Served
• ${company.track_record.team_experience} Team Experience
• ${company.track_record.availability} Monitoring & Support`;
  }

  generateResponse(query) {
    const relevantInfo = this.findRelevantInfo(query);
    
    if (relevantInfo) {
      return relevantInfo;
    }
    
    return "I'll let you know and get back to you, or else you can reach us at contact@paritybitsecurity.com for immediate assistance. Our team is available 24/7 for any security-related inquiries!";
  }
}

export default ComprehensiveRAGSystem;
