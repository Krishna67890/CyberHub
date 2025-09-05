import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { TextPlugin } from 'gsap/TextPlugin';
import './WhiteHat.css';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, TextPlugin);

const WhiteHat = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const cardsRef = useRef([]);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title typewriter effect
      gsap.to(titleRef.current, {
        text: {
          value: "WHITE HAT HACKERS",
          speed: 0.7,
          delimiter: "",
          className: "decrypting-text"
        },
        duration: 2,
        ease: "power2.inOut",
        onComplete: () => {
          gsap.to(titleRef.current, {
            text: {
              value: "WHITE HAT HACKERS",
              speed: 0.1,
              delimiter: "",
              className: "decrypted-text"
            },
            duration: 0.5
          });
        }
      });

      // Subtitle animation
      gsap.fromTo(subtitleRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: "power3.out",
          delay: 2.2
        }
      );

      // Shield animation
      gsap.to(".shield-icon", {
        scale: 1.1,
        rotation: 360,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

      // Floating elements animation
      gsap.to(".floating-element", {
        y: -20,
        rotation: 15,
        duration: 4,
        repeat: -1,
        yoyo: true,
        stagger: 0.3,
        ease: "sine.inOut"
      });

      // Code stream animation
      gsap.to(".code-stream", {
        y: -1000,
        duration: 4,
        repeat: -1,
        ease: "none",
        stagger: {
          each: 0.5,
          from: "random"
        }
      });

      // Cards animation with advanced effects
      cardsRef.current.forEach((card, index) => {
        gsap.fromTo(card,
          {
            opacity: 0,
            y: 150,
            scale: 0.9,
            rotationX: -45
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotationX: 0,
            duration: 1.5,
            ease: "back.out(1.8)",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse"
            },
            delay: index * 0.2
          }
        );
      });

      // Background pulse animation
      gsap.to(".background-pulse", {
        scale: 1.05,
        opacity: 0.4,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.5
      });

    }, sectionRef);

    return () => ctx.revert();
  }, [activeTab]);

  const certifications = [
    {
      name: "CEH (Certified Ethical Hacker)",
      issuer: "EC-Council",
      level: "Intermediate",
      focus: "Ethical hacking methodologies",
      icon: "📜"
    },
    {
      name: "OSCP (Offensive Security Certified Professional)",
      issuer: "Offensive Security",
      level: "Advanced",
      focus: "Hands-on penetration testing",
      icon: "⚔️"
    },
    {
      name: "CISSP (Certified Information Systems Security Professional)",
      issuer: "(ISC)²",
      level: "Expert",
      focus: "Security management",
      icon: "🛡️"
    },
    {
      name: "CompTIA Security+",
      issuer: "CompTIA",
      level: "Entry",
      focus: "Foundation security skills",
      icon: "🔐"
    }
  ];

  const methodologies = [
    {
      phase: "Reconnaissance",
      description: "Gathering information about the target system",
      tools: ["Nmap", "Shodan", "theHarvester"],
      icon: "🔍"
    },
    {
      phase: "Scanning",
      description: "Identifying open ports and services",
      tools: ["Nessus", "OpenVAS", "Masscan"],
      icon: "📡"
    },
    {
      phase: "Gaining Access",
      description: "Exploiting vulnerabilities",
      tools: ["Metasploit", "Burp Suite", "SQLmap"],
      icon: "🚪"
    },
    {
      phase: "Maintaining Access",
      description: "Ensuring persistent access",
      tools: ["Cobalt Strike", "Empire", "Powersploit"],
      icon: "🔒"
    },
    {
      phase: "Covering Tracks",
      description: "Removing evidence of testing",
      tools: ["Log cleaners", "File wipers", "Timestamp modifiers"],
      icon: "🧹"
    }
  ];

  const famousEthicalHackers = [
    {
      name: "Kevin Mitnick",
      achievement: "World's most famous hacker turned security consultant",
      company: "Mitnick Security Consulting",
      contribution: "Social engineering awareness",
      icon: "🎭"
    },
    {
      name: "Tsutomu Shimomura",
      achievement: "Helped capture Kevin Mitnick",
      company: "Security Expert",
      contribution: "Network security research",
      icon: "🕵️"
    },
    {
      name: "Charlie Miller",
      achievement: "Multiple zero-day discoveries",
      company: "Twitter (formerly)",
      contribution: "Automotive security research",
      icon: "🚗"
    },
    {
      name: "Dan Kaminsky",
      achievement: "DNS vulnerability discovery",
      company: "White Ops",
      contribution: "Internet security improvements",
      icon: "🌐"
    }
  ];

  const careerPaths = [
    {
      role: "Penetration Tester",
      salary: "$80,000 - $150,000",
      demand: "High",
      skills: ["Network hacking", "Web app testing", "Social engineering"],
      icon: "🎯"
    },
    {
      role: "Security Consultant",
      salary: "$100,000 - $200,000",
      demand: "Very High",
      skills: ["Risk assessment", "Compliance", "Strategy"],
      icon: "💼"
    },
    {
      role: "Security Architect",
      salary: "$120,000 - $220,000",
      demand: "High",
      skills: ["System design", "Security frameworks", "Cloud security"],
      icon: "🏗️"
    },
    {
      role: "Incident Responder",
      salary: "$90,000 - $160,000",
      demand: "Growing",
      skills: ["Forensics", "Malware analysis", "Threat hunting"],
      icon: "🚨"
    }
  ];

  return (
    <section ref={sectionRef} className="whitehat-page">
      {/* Animated Background Elements */}
      <div className="security-background">
        <div className="background-pulse pulse-1"></div>
        <div className="background-pulse pulse-2"></div>
        <div className="background-pulse pulse-3"></div>
        
        <div className="code-streams">
          {Array.from({ length: 8 }, (_, i) => (
            <div key={i} className="code-stream">
              {i % 2 === 0 ? "010101010101" : "101010101010"}
            </div>
          ))}
        </div>
      </div>

      <div className="floating-element element-1">🔒</div>
      <div className="floating-element element-2">🛡️</div>
      <div className="floating-element element-3">💻</div>
      <div className="shield-icon">🛡️</div>

      <div className="container">
        {/* Header Section */}
        <div className="header-section">
          <h1 ref={titleRef} className="main-title"></h1>
          <p ref={subtitleRef} className="subtitle">
            The Ethical Guardians of Cyberspace
          </p>
          <div className="trust-meter">
            <div className="meter-fill" style={{ width: '95%' }}>
              <div className="meter-glow"></div>
            </div>
            <span className="meter-label">HIGH TRUST & ETHICAL STANDING</span>
            <span className="meter-subtext">Certified & Authorized Security Professionals</span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="tab-navigation">
          <button 
            className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            📊 Overview
          </button>
          <button 
            className={`tab-btn ${activeTab === 'certifications' ? 'active' : ''}`}
            onClick={() => setActiveTab('certifications')}
          >
            📜 Certifications
          </button>
          <button 
            className={`tab-btn ${activeTab === 'methodologies' ? 'active' : ''}`}
            onClick={() => setActiveTab('methodologies')}
          >
            ⚙️ Methodologies
          </button>
          <button 
            className={`tab-btn ${activeTab === 'careers' ? 'active' : ''}`}
            onClick={() => setActiveTab('careers')}
          >
            💼 Careers
          </button>
          <button 
            className={`tab-btn ${activeTab === 'heroes' ? 'active' : ''}`}
            onClick={() => setActiveTab('heroes')}
          >
            🦸 Famous Hackers
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {activeTab === 'overview' && (
            <div className="overview-section">
              <h2 className="section-title">🛡️ Ethical Hacking Overview</h2>
              <div className="overview-grid">
                <div className="overview-card">
                  <h3>🎯 Purpose</h3>
                  <p>White hat hackers identify and fix security vulnerabilities before malicious actors can exploit them, acting as digital guardians for organizations.</p>
                </div>
                <div className="overview-card">
                  <h3>⚖️ Legality</h3>
                  <p>All activities are conducted with explicit permission, following strict legal and ethical guidelines outlined in penetration testing agreements.</p>
                </div>
                <div className="overview-card">
                  <h3>🌐 Impact</h3>
                  <p>Ethical hackers have prevented billions in potential damages and helped shape modern cybersecurity practices and standards.</p>
                </div>
                <div className="overview-card">
                  <h3>📈 Growth</h3>
                  <p>The ethical hacking market is growing at 20% annually, with increasing demand across all industries for security testing services.</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'certifications' && (
            <div className="certifications-section">
              <h2 className="section-title">📜 Professional Certifications</h2>
              <div className="certifications-grid">
                {certifications.map((cert, index) => (
                  <div
                    key={index}
                    ref={el => cardsRef.current[index] = el}
                    className="certification-card"
                  >
                    <div className="cert-header">
                      <span className="cert-icon">{cert.icon}</span>
                      <h3>{cert.name}</h3>
                      <span className="cert-level">{cert.level}</span>
                    </div>
                    <div className="cert-body">
                      <p className="cert-issuer">Issuer: {cert.issuer}</p>
                      <p className="cert-focus">Focus: {cert.focus}</p>
                    </div>
                    <div className="cert-footer">
                      <span className="cert-status">Industry Recognized</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'methodologies' && (
            <div className="methodologies-section">
              <h2 className="section-title">⚙️ Testing Methodologies</h2>
              <div className="methodologies-grid">
                {methodologies.map((method, index) => (
                  <div
                    key={index}
                    ref={el => cardsRef.current[index + 4] = el}
                    className="methodology-card"
                  >
                    <div className="method-header">
                      <span className="method-icon">{method.icon}</span>
                      <h3>{method.phase}</h3>
                    </div>
                    <p className="method-description">{method.description}</p>
                    <div className="tools-list">
                      <h4>🛠️ Common Tools:</h4>
                      <div className="tools-grid">
                        {method.tools.map((tool, i) => (
                          <span key={i} className="tool-tag">{tool}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'careers' && (
            <div className="careers-section">
              <h2 className="section-title">💼 Career Opportunities</h2>
              <div className="careers-grid">
                {careerPaths.map((career, index) => (
                  <div
                    key={index}
                    ref={el => cardsRef.current[index + 9] = el}
                    className="career-card"
                  >
                    <div className="career-header">
                      <span className="career-icon">{career.icon}</span>
                      <h3>{career.role}</h3>
                      <span className="demand-badge">{career.demand}</span>
                    </div>
                    <div className="career-body">
                      <p className="salary">💰 {career.salary}</p>
                      <div className="skills-list">
                        <h4>🔧 Key Skills:</h4>
                        <ul>
                          {career.skills.map((skill, i) => (
                            <li key={i}>{skill}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'heroes' && (
            <div className="heroes-section">
              <h2 className="section-title">🦸 Famous Ethical Hackers</h2>
              <div className="heroes-grid">
                {famousEthicalHackers.map((hero, index) => (
                  <div
                    key={index}
                    ref={el => cardsRef.current[index + 13] = el}
                    className="hero-card"
                  >
                    <div className="hero-header">
                      <span className="hero-icon">{hero.icon}</span>
                      <h3>{hero.name}</h3>
                    </div>
                    <div className="hero-body">
                      <p className="achievement">{hero.achievement}</p>
                      <p className="company">🏢 {hero.company}</p>
                      <p className="contribution">🎯 {hero.contribution}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Call to Action */}
        <div className="cta-section">
          <div className="cta-content">
            <h2>🚀 Start Your Ethical Hacking Journey</h2>
            <p>Join the ranks of cybersecurity professionals protecting the digital world</p>
            <div className="cta-buttons">
              <button className="cta-btn primary">Explore Training</button>
              <button className="cta-btn secondary">Find Certifications</button>
              <button className="cta-btn tertiary">Join Communities</button>
            </div>
          </div>
        </div>

        {/* Ethical Guidelines */}
        <div className="guidelines-section">
          <h2 className="section-title">⚖️ Ethical Guidelines</h2>
          <div className="guidelines-list">
            <div className="guideline-item">
              <span className="guideline-number">1</span>
              <p>Always obtain written permission before testing any system</p>
            </div>
            <div className="guideline-item">
              <span className="guideline-number">2</span>
              <p>Respect the scope of engagement and testing boundaries</p>
            </div>
            <div className="guideline-item">
              <span className="guideline-number">3</span>
              <p>Protect the confidentiality of discovered vulnerabilities</p>
            </div>
            <div className="guideline-item">
              <span className="guideline-number">4</span>
              <p>Follow responsible disclosure practices</p>
            </div>
            <div className="guideline-item">
              <span className="guideline-number">5</span>
              <p>Do not cause unnecessary damage or disruption</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhiteHat;