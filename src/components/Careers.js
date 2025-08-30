import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, ChevronDown, Code, Monitor, Cloud, Shield } from 'lucide-react';
import './Careers.css';

const Careers = () => {
  const [expandedJob, setExpandedJob] = useState(null);

  const jobs = [
    {
      id: 1,
      title: "Backend Engineering Intern",
      department: "Engineering",
      location: "Remote / Hybrid",
      icon: <Code className="job-icon" />,
      summary: "Build scalable server-side applications and APIs",
      applicationLink: "https://forms.gle/MkDwWHHMRRw62hkk9",
      responsibilities: [
        "Write, test, and debug backend code using languages like Python, Java, Node.js, or Go to build server-side applications and APIs",
        "Design, query, and maintain databases (SQL/NoSQL), write efficient queries, and ensure data integrity and security",
        "Create RESTful APIs, GraphQL endpoints, or microservices, and integrate with third-party services and external APIs",
        "Assist in designing scalable backend systems, understand distributed systems concepts, and contribute to architectural decisions",
        "Write unit tests, integration tests, and participate in code reviews to maintain high code quality and reliability",
        "Monitor application performance, identify bottlenecks, and implement optimizations for speed and efficiency",
        "Document code, APIs, and processes clearly, and collaborate effectively with frontend developers and other team members",
        "Learn deployment processes, work with CI/CD pipelines, containerization (Docker), and cloud platforms (AWS, GCP, Azure)",
        "Investigate and resolve production issues, analyze logs, and implement monitoring solutions",
        "Stay updated with backend technologies, attend team meetings, participate in code reviews, and work on assigned projects to develop technical skills"
      ]
    },
    {
      id: 2,
      title: "Frontend Developer (UI/UX) Intern",
      department: "Design & Development",
      location: "Remote / Hybrid",
      icon: <Monitor className="job-icon" />,
      summary: "Create beautiful and intuitive user interfaces",
      applicationLink: "https://forms.gle/iqjeSazLbGE95Yu88",
      responsibilities: [
        "Build responsive web interfaces using HTML, CSS, JavaScript, and modern frameworks like React, Vue.js, or Angular",
        "Convert design mockups and wireframes into interactive, pixel-perfect user interfaces that match design specifications",
        "Conduct user research, create user personas, analyze user behavior, and gather feedback to improve product usability",
        "Create and maintain component libraries, style guides, and design systems to ensure consistency across applications",
        "Design low and high-fidelity prototypes using tools like Figma, Sketch, Adobe XD, or InVision to visualize user flows",
        "Ensure applications work seamlessly across different browsers, devices, and screen sizes through responsive design principles",
        "Optimize frontend performance through code splitting, lazy loading, image optimization, and minimizing bundle sizes",
        "Implement WCAG guidelines, ensure proper semantic HTML, keyboard navigation, and screen reader compatibility",
        "Connect frontend applications with backend services, handle data fetching, state management, and error handling",
        "Conduct usability testing sessions, A/B tests, and analyze user metrics to identify areas for improvement",
        "Master design software like Figma, Adobe Creative Suite, and prototyping tools to create compelling visual designs",
        "Work closely with system designers, backend developers, product managers, and stakeholders to deliver cohesive user experiences"
      ]
    },
    {
      id: 3,
      title: "DevOps & Deployment Intern",
      department: "Infrastructure",
      location: "Remote / Hybrid",
      icon: <Cloud className="job-icon" />,
      summary: "Automate and optimize deployment pipelines",
      applicationLink: "https://forms.gle/Dgq8x4cHd5A57m7F9",
      responsibilities: [
        "Build, maintain, and optimize continuous integration and deployment pipelines using tools like Jenkins, GitLab CI, GitHub Actions, or Azure DevOps",
        "Write and manage infrastructure using tools like Terraform, Ansible, CloudFormation, or Pulumi to automate server provisioning and configuration",
        "Deploy and manage applications on cloud platforms (AWS, Azure, GCP), configure services, and optimize cloud resource usage and costs",
        "Create Docker containers, manage Kubernetes clusters, write deployment manifests, and handle container scaling and load balancing",
        "Implement monitoring solutions using tools like Prometheus, Grafana, ELK Stack, or Datadog to track application performance and system health",
        "Write automation scripts in Bash, Python, or PowerShell to streamline deployment processes, system maintenance, and routine operational tasks",
        "Implement security best practices, manage secrets and credentials, configure firewalls, and ensure compliance with security standards",
        "Manage Git workflows, handle merge conflicts, implement branching strategies, and maintain code repository organization",
        "Set up and maintain development, staging, and production environments, ensuring consistency and proper isolation between environments",
        "Monitor system alerts, respond to outages, perform root cause analysis, and implement solutions to prevent future incidents",
        "Analyze system performance metrics, identify bottlenecks, and implement optimizations for scalability and reliability",
        "Document deployment procedures, create runbooks, and continuously improve development and deployment workflows"
      ]
    },
    {
      id: 4,
      title: "Security Analyst Intern",
      department: "Cybersecurity",
      location: "Remote / Hybrid",
      icon: <Shield className="job-icon" />,
      summary: "Analyze and strengthen security measures",
      applicationLink: "https://forms.gle/RZs67TXjZnBCK5hR7",
      responsibilities: [
        "Create professional presentations for stakeholders, prepare demo materials, and present findings or updates to management and technical teams",
        "Study emerging security trends, research industry best practices, analyze competitor products, and stay updated on cybersecurity developments",
        "Research security tools and vendors, compare solutions, prepare evaluation reports, and assist in developing tools with procurement processes",
        "Develop technical blog posts, whitepapers, case studies, and marketing materials that communicate security concepts to various audiences",
        "Collect and analyze security-related data, generate reports, create dashboards, and present insights in clear, actionable formats",
        "Having compliance, risk assessment, monitoring and detections skills and knowledge is a plus but not mandatory"
      ]
    }
  ];

  const toggleJob = (jobId) => {
    setExpandedJob(expandedJob === jobId ? null : jobId);
  };

  const handleApplyClick = (applicationLink) => {
    window.open(applicationLink, '_blank');
  };

  return (
    <section id="careers" className="careers">
      <div className="container">
        <motion.div
          className="careers-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="section-title gradient-text">Join Our Team</h2>
          <p className="section-subtitle">
            Shape the future of cybersecurity with ParityBit Security. 
            Explore exciting internship opportunities and grow your career with us.
          </p>
        </motion.div>

        <div className="jobs-container">
          {jobs.map((job, index) => (
            <motion.div
              key={job.id}
              className="job-card"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="job-header" onClick={() => toggleJob(job.id)}>
                <div className="job-info">
                  <div className="job-icon-wrapper">
                    {job.icon}
                  </div>
                  <div className="job-details">
                    <h3 className="job-title">{job.title}</h3>
                    <div className="job-meta">
                      <span className="job-department">{job.department}</span>
                      <span className="job-divider">•</span>
                      <span className="job-location">{job.location}</span>
                    </div>
                    <p className="job-summary">{job.summary}</p>
                  </div>
                </div>
                <motion.div
                  className="expand-icon"
                  animate={{ rotate: expandedJob === job.id ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown />
                </motion.div>
              </div>

              <AnimatePresence>
                {expandedJob === job.id && (
                  <motion.div
                    className="job-content"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="job-responsibilities">
                      <h4>Key Responsibilities:</h4>
                      <ul>
                        {job.responsibilities.map((responsibility, idx) => (
                          <motion.li
                            key={idx}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.05 }}
                          >
                            {responsibility}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                    <div className="job-actions">
                      <motion.button
                        className="apply-btn"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => handleApplyClick(job.applicationLink)}
                      >
                        Apply Now
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="careers-cta"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3>Don't see the right fit?</h3>
          <p>We're always looking for talented individuals. Send us your resume and let's talk!</p>
          <motion.button
            className="general-inquiry-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.location.href = 'mailto:contact@paritybitsecurity.com?subject=General Inquiry - Career Opportunity'}
          >
            <Briefcase className="btn-icon" />
            General Inquiry
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Careers; 