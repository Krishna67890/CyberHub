import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';
import './Hacktivists.css';

gsap.registerPlugin(ScrollTrigger, TextPlugin);

const Hacktivists = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const cardsRef = useRef([]);
  const timelineRef = useRef(null);
  const [activeTab, setActiveTab] = useState('legal');

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Typewriter effect for title
      gsap.to(titleRef.current, {
        text: {
          value: "HACKTIVISM: ACTIVISM OR CRIME?",
          speed: 1,
          delimiter: ""
        },
        duration: 2,
        ease: "power2.inOut"
      });

      // Subtitle animation
      gsap.fromTo(subtitleRef.current,
        { opacity: 0, x: -100 },
        {
          opacity: 1,
          x: 0,
          duration: 1.5,
          ease: "power3.out",
          delay: 2.2
        }
      );

      // Animated background elements
      gsap.to(".activist-icon", {
        y: -20,
        rotation: 360,
        duration: 4,
        repeat: -1,
        yoyo: true,
        stagger: 0.3,
        ease: "sine.inOut"
      });

      // Pulse animation for warning elements
      gsap.to(".pulse-warning", {
        scale: 1.05,
        opacity: 0.8,
        duration: 1,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
      });

      // Cards animation with ScrollTrigger
      cardsRef.current.forEach((card, index) => {
        gsap.fromTo(card,
          {
            opacity: 0,
            y: 100,
            rotationY: -90
          },
          {
            opacity: 1,
            y: 0,
            rotationY: 0,
            duration: 1.2,
            ease: "back.out(1.8)",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse"
            },
            delay: index * 0.15
          }
        );
      });

      // Continuous background animation
      gsap.to(".political-shape", {
        rotation: 360,
        duration: 25,
        repeat: -1,
        ease: "none",
        transformOrigin: "center center"
      });

    }, sectionRef);

    return () => ctx.revert();
  }, [activeTab]);

  const legalConsequences = [
    {
      title: "🇺🇸 US Federal Charges",
      icon: "⚖️",
      charges: [
        "Computer Fraud and Abuse Act (CFAA) violations",
        "Wire fraud (18 U.S.C. § 1343)",
        "Identity theft (18 U.S.C. § 1028)",
        "Conspiracy charges",
        "RICO Act violations for organized activity"
      ],
      penalties: "Up to 20 years imprisonment + $250,000 fines per count",
      cases: ["Anonymous members sentenced to 10+ years", "LulzSec members received 5-15 years"]
    },
    {
      title: "🌐 International Laws",
      icon: "🔄",
      charges: [
        "EU Directive 2013/40/EU on cyber attacks",
        "UK Computer Misuse Act 1990",
        "Council of Europe Cybercrime Convention",
        "Extradition treaties for cross-border hacking"
      ],
      penalties: "International arrest warrants + extradition",
      cases: ["UK hacktivists extradited to US", "EU-wide prosecution coordination"]
    },
    {
      title: "💸 Civil Liability",
      icon: "💰",
      charges: [
        "Tortious interference with business",
        "Defamation and libel",
        "Emotional distress claims",
        "Punitive damages",
        "Class action lawsuits"
      ],
      penalties: "Millions in damages + permanent injunctions",
      cases: ["Companies suing for business interruption", "Individual plaintiffs for privacy violations"]
    },
    {
      title: "🔒 Enhanced Sentencing",
      icon: "📈",
      factors: [
        "Political motivation considered aggravating",
        "Multiple victims = stacked charges",
        "Sophisticated means enhancement",
        "Leadership role in hacktivist group",
        "Obstruction of justice"
      ],
      penalties: "+30% sentence enhancement + supervised release",
      cases: ["Judges citing 'terroristic motives'", "Enhanced sentences for group leaders"]
    }
  ];

  const famousCases = [
    {
      name: "Anonymous Operations",
      outcome: "100+ convictions, sentences up to 15 years",
      lesson: "Decentralization doesn't prevent prosecution"
    },
    {
      name: "LulzSec Takedown",
      outcome: "Core members sentenced to 5-15 years",
      lesson: "Internal betrayals common in hacktivist groups"
    },
    {
      name: "WikiLeaks Associates",
      outcome: "Multiple prosecutions under Espionage Act",
      lesson: "Journalistic claims don't protect against hacking charges"
    },
    {
      name: "Anti-Scientology Hackers",
      outcome: "Long prison sentences + lifetime monitoring",
      lesson: "Religious targeting brings enhanced penalties"
    }
  ];

  const protectiveMeasures = [
    {
      title: "📢 Legal Activism",
      methods: ["Peaceful protests", "Digital petitions", "Legal whistleblowing", "FOIA requests"],
      protection: "First Amendment protection"
    },
    {
      title: "🔐 Secure Advocacy",
      methods: ["Encrypted communication", "VPN usage", "No illegal hacking", "Public awareness campaigns"],
      protection: "Reduced legal exposure"
    },
    {
      title: "⚖️ Know Your Rights",
      methods: ["Legal observation", "Right to remain silent", "Attorney consultation", "No self-incrimination"],
      protection: "Constitutional protections"
    },
    {
      title: "🌐 International Considerations",
      methods: ["Understand local laws", "Avoid cross-border hacking", "Extradition risks", "Dual criminality"],
      protection: "Reduced international liability"
    }
  ];

  return (
    <section ref={sectionRef} className="hacktivists-page">
      {/* Animated Background Elements */}
      <div className="political-shape shape-1"></div>
      <div className="political-shape shape-2"></div>
      <div className="political-shape shape-3"></div>
      
      <div className="activist-icon icon-1">✊</div>
      <div className="activist-icon icon-2">🔓</div>
      <div className="activist-icon icon-3">🌐</div>
      <div className="activist-icon icon-4">⚖️</div>

      <div className="container">
        {/* Header Section */}
        <div className="header-section">
          <h1 ref={titleRef} className="main-title"></h1>
          <p ref={subtitleRef} className="subtitle">
            Where Digital Activism Meets Cybercrime Law
          </p>
          <div className="risk-indicator">
            <span className="risk-label pulse-warning">EXTREME LEGAL RISK</span>
            <div className="risk-bar">
              <div className="risk-fill" style={{ width: '85%' }}></div>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="tab-navigation">
          <button 
            className={`tab-btn ${activeTab === 'legal' ? 'active' : ''}`}
            onClick={() => setActiveTab('legal')}
          >
            ⚖️ Legal Consequences
          </button>
          <button 
            className={`tab-btn ${activeTab === 'cases' ? 'active' : ''}`}
            onClick={() => setActiveTab('cases')}
          >
            📋 Famous Cases
          </button>
          <button 
            className={`tab-btn ${activeTab === 'protection' ? 'active' : ''}`}
            onClick={() => setActiveTab('protection')}
          >
            🛡️ Safe Advocacy
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {activeTab === 'legal' && (
            <div className="legal-consequences">
              <h2 className="section-title">🚨 Severe Legal Consequences</h2>
              <div className="consequences-grid">
                {legalConsequences.map((item, index) => (
                  <div
                    key={index}
                    ref={el => cardsRef.current[index] = el}
                    className="consequence-card"
                  >
                    <div className="card-header">
                      <span className="card-icon">{item.icon}</span>
                      <h3>{item.title}</h3>
                    </div>
                    
                    <div className="card-content">
                      <h4>📋 Charges Include:</h4>
                      <ul>
                        {item.charges?.map((charge, i) => (
                          <li key={i}>{charge}</li>
                        ))}
                        {item.factors?.map((factor, i) => (
                          <li key={i}>{factor}</li>
                        ))}
                      </ul>
                      
                      <div className="penalty-section">
                        <h4>⚡ Penalties:</h4>
                        <p className="penalty-text">{item.penalties}</p>
                      </div>
                      
                      {item.cases && (
                        <div className="cases-section">
                          <h4>📌 Notable Cases:</h4>
                          <ul>
                            {item.cases.map((caseItem, i) => (
                              <li key={i}>{caseItem}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'cases' && (
            <div className="famous-cases">
              <h2 className="section-title">📜 High-Profile Prosecutions</h2>
              <div className="cases-grid">
                {famousCases.map((caseItem, index) => (
                  <div
                    key={index}
                    ref={el => cardsRef.current[index + 4] = el}
                    className="case-card"
                  >
                    <h3>{caseItem.name}</h3>
                    <div className="case-outcome">
                      <span className="outcome-label">Outcome:</span>
                      <p className="outcome-text">{caseItem.outcome}</p>
                    </div>
                    <div className="case-lesson">
                      <span className="lesson-label">Lesson:</span>
                      <p className="lesson-text">{caseItem.lesson}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'protection' && (
            <div className="protective-measures">
              <h2 className="section-title">🛡️ Legal Activism Methods</h2>
              <div className="protection-grid">
                {protectiveMeasures.map((measure, index) => (
                  <div
                    key={index}
                    ref={el => cardsRef.current[index + 8] = el}
                    className="protection-card"
                  >
                    <h3>{measure.title}</h3>
                    <div className="methods-list">
                      <h4>✅ Recommended Methods:</h4>
                      <ul>
                        {measure.methods.map((method, i) => (
                          <li key={i}>{method}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="protection-info">
                      <span className="protection-label">Legal Protection:</span>
                      <p>{measure.protection}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Critical Warning */}
        <div className="critical-warning">
          <div className="warning-content">
            <span className="warning-icon pulse-warning">🚨</span>
            <h3>Critical Legal Warning</h3>
            <p>
              Hacktivism is prosecuted as cyber terrorism under current laws. 
              Political motivation is considered an AGGRAVATING factor, not a mitigating one. 
              Governments worldwide coordinate to prosecute hacktivists across international borders.
            </p>
            <div className="warning-stats">
              <div className="stat">
                <span className="stat-number">95%</span>
                <span className="stat-label">Conviction Rate</span>
              </div>
              <div className="stat">
                <span className="stat-number">10+</span>
                <span className="stat-label">Years Average Sentence</span>
              </div>
              <div className="stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">Extradition Success</span>
              </div>
            </div>
          </div>
        </div>

        {/* Alternative Actions */}
        <div className="alternatives-section">
          <h2 className="section-title">✅ Legal Alternatives for Change</h2>
          <div className="alternatives-list">
            <div className="alternative-item">
              <span className="alt-icon">📝</span>
              <h4>Legal Whistleblowing</h4>
              <p>Use official channels protected by whistleblower laws</p>
            </div>
            <div className="alternative-item">
              <span className="alt-icon">🎯</span>
              <h4>Digital Organizing</h4>
              <p>Coordinate peaceful protests and awareness campaigns</p>
            </div>
            <div className="alternative-item">
              <span className="alt-icon">⚖️</span>
              <h4>Impact Litigation</h4>
              <p>Support test cases that challenge unjust laws</p>
            </div>
            <div className="alternative-item">
              <span className="alt-icon">📊</span>
              <h4>Data Journalism</h4>
              <p>Publish research through protected journalistic channels</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hacktivists;