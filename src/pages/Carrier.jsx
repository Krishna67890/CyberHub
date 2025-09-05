import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Carrier.css';

gsap.registerPlugin(ScrollTrigger);

const Carrier = () => {
  const mainRef = useRef(null);
  const titleRef = useRef(null);
  const cardRefs = useRef([]);
  const pathRef = useRef(null);

  useEffect(() => {
    // Initial animations
    gsap.fromTo(titleRef.current, 
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1.5, ease: "power3.out" }
    );

    // Card animations with scroll trigger
    cardRefs.current.forEach((card, index) => {
      gsap.fromTo(card,
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: card,
            start: "top 80%",
            toggleActions: "play none none reverse"
          },
          delay: index * 0.2
        }
      );
    });

    // Path animation
    const pathTween = gsap.fromTo(pathRef.current,
      { strokeDasharray: 1000, strokeDashoffset: 1000 },
      { 
        strokeDashoffset: 0,
        duration: 5,
        scrollTrigger: {
          trigger: pathRef.current,
          start: "top center",
          end: "bottom center",
          scrub: true
        }
      }
    );

    return () => {
      // Clean up scroll triggers
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  const legalHackingFields = [
    {
      title: "Penetration Testing",
      description: "Authorized simulated cyber attacks to evaluate system security",
      skills: ["Network Security", "Vulnerability Assessment", "Exploitation Techniques", "Reporting"],
      certifications: ["CEH", "OSCP", "GPEN"]
    },
    {
      title: "Digital Forensics",
      description: "Investigation and recovery of data from digital devices for legal evidence",
      skills: ["Data Recovery", "Evidence Handling", "Chain of Custody", "Legal Procedures"],
      certifications: ["GCFE", "GCFA", "CCFP"]
    },
    {
      title: "Incident Response",
      description: "Managing and responding to security breaches and cyber attacks",
      skills: ["Threat Analysis", "Containment Strategies", "Eradication Procedures", "Recovery Planning"],
      certifications: ["GCIH", "ECIH", "CIRC"]
    },
    {
      title: "Security Compliance",
      description: "Ensuring organizations meet regulatory and legal security requirements",
      skills: ["Regulatory Knowledge", "Risk Assessment", "Auditing", "Policy Development"],
      certifications: ["CISSP", "CISA", "CRISC"]
    },
    {
      title: "Malware Analysis",
      description: "Examining malicious software to understand its behavior and origin",
      skills: ["Reverse Engineering", "Code Analysis", "Behavior Monitoring", "Indicator Extraction"],
      certifications: ["GREM", "CREA"]
    },
    {
      title: "Threat Intelligence",
      description: "Collecting and analyzing information about emerging cyber threats",
      skills: ["Data Analysis", "Trend Identification", "Reporting", "Strategic Planning"],
      certifications: ["GCTI", "CTIA"]
    }
  ];

  const learningPath = [
    "Foundation: Networking, Operating Systems, Programming",
    "Cybersecurity Basics: Security Principles, Cryptography",
    "Legal Framework: Cyber Laws, Regulations, Ethics",
    "Specialized Training: Choose your field of expertise",
    "Certifications: Obtain relevant credentials",
    "Practical Experience: Labs, CTFs, Internships",
    "Continuous Learning: Stay updated with latest threats and defenses"
  ];

  return (
    <div className="carrier-container" ref={mainRef}>
      <header className="carrier-header">
        <h1 ref={titleRef}>Legal Hacking Career Paths in Cybersecurity</h1>
        <p>Explore authorized cybersecurity roles where hacking skills are used for defense and protection</p>
      </header>

      <section className="fields-section">
        <h2>Legal Hacking Specializations</h2>
        <div className="fields-grid">
          {legalHackingFields.map((field, index) => (
            <div 
              key={index}
              className="field-card"
              ref={el => cardRefs.current[index] = el}
            >
              <h3>{field.title}</h3>
              <p>{field.description}</p>
              <div className="skills">
                <h4>Key Skills:</h4>
                <ul>
                  {field.skills.map((skill, i) => (
                    <li key={i}>{skill}</li>
                  ))}
                </ul>
              </div>
              <div className="certifications">
                <h4>Certifications:</h4>
                <div className="cert-tags">
                  {field.certifications.map((cert, i) => (
                    <span key={i} className="cert-tag">{cert}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="learning-path">
        <h2>Learning Pathway to Legal Hacking</h2>
        <div className="path-container">
          <svg className="path-svg" viewBox="0 0 100 600" preserveAspectRatio="none">
            <path
              ref={pathRef}
              d="M50 0 C50 0 50 100 50 100 C50 100 30 120 50 140 C70 160 50 180 50 200 C50 220 30 240 50 260 C70 280 50 300 50 320 C50 340 70 360 50 380 C30 400 50 420 50 440 C50 460 70 480 50 500 C30 520 50 540 50 560 C50 580 70 600 50 600"
              fill="none"
              stroke="var(--accent-color)"
              strokeWidth="2"
            />
          </svg>
          <div className="path-steps">
            {learningPath.map((step, index) => (
              <div key={index} className="path-step">
                <div className="step-circle">{index + 1}</div>
                <p>{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="resources-section">
        <h2>Essential Knowledge Areas</h2>
        <div className="resources-grid">
          <div className="resource-card">
            <h3>Technical Skills</h3>
            <ul>
              <li>Network protocols and security</li>
              <li>Operating system internals</li>
              <li>Programming (Python, JavaScript, C/C++)</li>
              <li>Web application security</li>
              <li>Cryptography principles</li>
            </ul>
          </div>
          <div className="resource-card">
            <h3>Legal Knowledge</h3>
            <ul>
              <li>Computer Fraud and Abuse Act (CFAA)</li>
              <li>Digital Millennium Copyright Act (DMCA)</li>
              <li>General Data Protection Regulation (GDPR)</li>
              <li>Health Insurance Portability and Accountability Act (HIPAA)</li>
              <li>Payment Card Industry Data Security Standard (PCI DSS)</li>
            </ul>
          </div>
          <div className="resource-card">
            <h3>Ethical Frameworks</h3>
            <ul>
              <li>Professional codes of conduct</li>
              <li>Responsible disclosure practices</li>
              <li>Privacy protection principles</li>
              <li>Chain of custody procedures</li>
              <li>Client confidentiality agreements</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Carrier;