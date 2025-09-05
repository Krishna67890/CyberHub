import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Flip } from 'gsap/Flip';
import './GrayHat.css';

gsap.registerPlugin(ScrollTrigger, Flip);

const GrayHat = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const cardsRef = useRef([]);
  const timelineRef = useRef(null);
  const [activeTab, setActiveTab] = useState('legal');

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Main title animation
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: -100, rotationX: -90 },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 1.5,
          ease: "back.out(1.7)",
          delay: 0.5
        }
      );

      // Subtitle animation
      gsap.fromTo(subtitleRef.current,
        { opacity: 0, x: -100 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: "power3.out",
          delay: 1
        }
      );

      // Floating particles animation
      gsap.to(".floating-particle", {
        y: -20,
        rotation: 360,
        duration: 3,
        repeat: -1,
        yoyo: true,
        stagger: 0.2,
        ease: "sine.inOut"
      });

      // Cards animation with ScrollTrigger
      cardsRef.current.forEach((card, index) => {
        gsap.fromTo(card,
          {
            opacity: 0,
            y: 100,
            scale: 0.8
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: "elastic.out(1, 0.8)",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse"
            },
            delay: index * 0.1
          }
        );
      });

      // Continuous background animation
      gsap.to(".background-shape", {
        rotation: 360,
        duration: 20,
        repeat: -1,
        ease: "none",
        transformOrigin: "center center"
      });

      // Tab content animation
      timelineRef.current = gsap.timeline({ paused: true });
      timelineRef.current.to(".tab-content", {
        opacity: 0,
        y: 50,
        duration: 0.3,
        onComplete: () => {
          gsap.to(".tab-content", {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out"
          });
        }
      });

    }, sectionRef);

    return () => ctx.revert();
  }, [activeTab]);

  const handleTabChange = (tab) => {
    if (timelineRef.current) {
      timelineRef.current.restart();
    }
    setActiveTab(tab);
  };

  const legalRisks = [
    {
      title: "🚨 Unauthorized Access",
      description: "Even with good intentions, accessing systems without permission violates computer crime laws",
      penalty: "Up to 5 years imprisonment",
      law: "Computer Fraud and Abuse Act (CFAA)"
    },
    {
      title: "⚖️ Civil Liability",
      description: "Companies can sue for damages caused during unauthorized security testing",
      penalty: "Millions in damages + legal fees",
      law: "Various state and federal laws"
    },
    {
      title: "🔒 Data Protection Violations",
      description: "Accessing personal data during testing may violate privacy laws",
      penalty: "GDPR fines up to €20 million",
      law: "GDPR, CCPA, HIPAA"
    },
    {
      title: "🌐 International Laws",
      description: "Cross-border hacking attempts invoke multiple jurisdictions",
      penalty: "Extradition + foreign prison",
      law: "International cybercrime treaties"
    }
  ];

  const safePractices = [
    {
      title: "📝 Get Written Permission",
      description: "Always obtain explicit written consent before testing any system"
    },
    {
      title: "🕵️ Responsible Disclosure",
      description: "Report vulnerabilities through proper channels without exploiting them"
    },
    {
      title: "⚖️ Know Local Laws",
      description: "Understand computer crime laws in your jurisdiction and the target's location"
    },
    {
      title: "🔒 No Data Theft",
      description: "Never copy, modify, or exfiltrate data during testing"
    },
    {
      title: "📞 Legal Consultation",
      description: "Consult with a cybersecurity attorney before any security research"
    },
    {
      title: "🎯 Scope Limitation",
      description: "Strictly limit testing to agreed-upon systems and methods"
    }
  ];

  const ethicalAlternatives = [
    {
      title: "💰 Bug Bounty Programs",
      description: "Earn legal rewards from companies' official vulnerability disclosure programs",
      platforms: ["HackerOne", "Bugcrowd", "Synack"]
    },
    {
      title: "🛡️ Penetration Testing",
      description: "Get certified and work as a professional ethical hacker",
      certifications: ["OSCP", "CEH", "GPEN"]
    },
    {
      title: "🔍 Security Research",
      description: "Publish research through academic channels and security conferences",
      venues: ["Black Hat", "DEF CON", "Academic journals"]
    }
  ];

  return (
    <section ref={sectionRef} className="grayhat-page">
      {/* Animated Background Elements */}
      <div className="background-shape shape-1"></div>
      <div className="background-shape shape-2"></div>
      <div className="background-shape shape-3"></div>
      
      <div className="floating-particle particle-1">⚖️</div>
      <div className="floating-particle particle-2">🔒</div>
      <div className="floating-particle particle-3">🛡️</div>
      <div className="floating-particle particle-4">⚡</div>

      <div className="container">
        {/* Header Section */}
        <div className="header-section">
          <h1 ref={titleRef} className="main-title">
            GRAY HAT HACKING
          </h1>
          <p ref={subtitleRef} className="subtitle">
            The Legal Gray Area Between White and Black Hat
          </p>
          <div className="risk-meter">
            <div className="meter-fill" style={{ width: '65%' }}></div>
            <span className="meter-label">High Legal Risk</span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="tab-navigation">
          <button 
            className={`tab-btn ${activeTab === 'legal' ? 'active' : ''}`}
            onClick={() => handleTabChange('legal')}
          >
            ⚖️ Legal Risks
          </button>
          <button 
            className={`tab-btn ${activeTab === 'practices' ? 'active' : ''}`}
            onClick={() => handleTabChange('practices')}
          >
            🛡️ Safe Practices
          </button>
          <button 
            className={`tab-btn ${activeTab === 'alternatives' ? 'active' : ''}`}
            onClick={() => handleTabChange('alternatives')}
          >
            💰 Ethical Alternatives
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {activeTab === 'legal' && (
            <div className="legal-risks">
              <h2 className="section-title">🚨 Legal Dangers of Gray Hat Hacking</h2>
              <div className="cards-grid">
                {legalRisks.map((risk, index) => (
                  <div
                    key={index}
                    ref={el => cardsRef.current[index] = el}
                    className="risk-card"
                  >
                    <h3>{risk.title}</h3>
                    <p>{risk.description}</p>
                    <div className="risk-details">
                      <span className="penalty">📌 {risk.penalty}</span>
                      <span className="law">⚖️ {risk.law}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'practices' && (
            <div className="safe-practices">
              <h2 className="section-title">🛡️ Staying on the Right Side of the Law</h2>
              <div className="practices-grid">
                {safePractices.map((practice, index) => (
                  <div
                    key={index}
                    ref={el => cardsRef.current[index + 4] = el}
                    className="practice-card"
                  >
                    <h3>{practice.title}</h3>
                    <p>{practice.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'alternatives' && (
            <div className="ethical-alternatives">
              <h2 className="section-title">💡 Legal Ways to Use Your Skills</h2>
              <div className="alternatives-grid">
                {ethicalAlternatives.map((alternative, index) => (
                  <div
                    key={index}
                    ref={el => cardsRef.current[index + 10] = el}
                    className="alternative-card"
                  >
                    <h3>{alternative.title}</h3>
                    <p>{alternative.description}</p>
                    <div className="platforms">
                      {alternative.platforms?.map((platform, i) => (
                        <span key={i} className="platform-tag">{platform}</span>
                      ))}
                      {alternative.certifications?.map((cert, i) => (
                        <span key={i} className="cert-tag">{cert}</span>
                      ))}
                      {alternative.venues?.map((venue, i) => (
                        <span key={i} className="venue-tag">{venue}</span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Warning Section */}
        <div className="warning-section">
          <div className="warning-content">
            <span className="warning-icon">⚠️</span>
            <h3>Important Legal Notice</h3>
            <p>
              Gray hat activities remain illegal in most jurisdictions. Even with 
              good intentions, unauthorized access can lead to severe legal consequences. 
              Always choose legal and ethical security research methods.
            </p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="cta-section">
          <h2>Ready to Go Legit?</h2>
          <p>Transition from gray hat to white hat and build a sustainable cybersecurity career</p>
          <div className="cta-buttons">
            <button className="cta-btn primary">Explore Bug Bounties</button>
            <button className="cta-btn secondary">Get Certified</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GrayHat;