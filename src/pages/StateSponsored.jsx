import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import { TextPlugin } from 'gsap/TextPlugin';
import './StateSponsored.css';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, TextPlugin);

const StateSponsored = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const cardsRef = useRef([]);
  const timelineRef = useRef(null);
  const [activeTab, setActiveTab] = useState('laws');

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Classified document reveal animation
      gsap.fromTo('.classified-stamp', 
        { scale: 0, rotation: -180 },
        {
          scale: 1,
          rotation: 0,
          duration: 1.5,
          ease: "elastic.out(1, 0.8)",
          delay: 0.5
        }
      );

      // Title decryption effect
      gsap.to(titleRef.current, {
        text: {
          value: "STATE-SPONSORED HACKING",
          speed: 0.7,
          delimiter: "",
          className: "decrypting-text"
        },
        duration: 2.5,
        ease: "power2.inOut",
        onComplete: () => {
          gsap.to(titleRef.current, {
            text: {
              value: "STATE-SPONSORED HACKING",
              speed: 0.1,
              delimiter: "",
              className: "decrypted-text"
            },
            duration: 0.5
          });
        }
      });

      // Subtitle animation with delay
      gsap.fromTo(subtitleRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.5,
          ease: "power3.out",
          delay: 3
        }
      );

      // Radar sweep animation
      gsap.to('.radar-sweep', {
        rotation: 360,
        duration: 4,
        repeat: -1,
        ease: "none",
        transformOrigin: "center center"
      });

      // Satellite orbit animation
      gsap.to('.satellite', {
        motionPath: {
          path: [
            { x: 0, y: 0 },
            { x: 100, y: -50 },
            { x: 200, y: 0 },
            { x: 100, y: 50 },
            { x: 0, y: 0 }
          ],
          type: "cubic",
          curviness: 1.5
        },
        duration: 8,
        repeat: -1,
        ease: "sine.inOut"
      });

      // Data stream animation
      gsap.to('.data-stream', {
        y: -1000,
        duration: 3,
        repeat: -1,
        ease: "none",
        stagger: {
          each: 0.2,
          from: "random"
        }
      });

      // Cards animation with intelligence dossier effect
      cardsRef.current.forEach((card, index) => {
        gsap.fromTo(card,
          {
            opacity: 0,
            y: 200,
            scale: 0.9,
            rotationY: -180
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            rotationY: 0,
            duration: 1.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              toggleActions: "play none none reverse"
            },
            delay: index * 0.2
          }
        );
      });

      // Background map pulse animation
      gsap.to('.map-pulse', {
        scale: 1.1,
        opacity: 0.3,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.5
      });

    }, sectionRef);

    return () => ctx.revert();
  }, [activeTab]);

  const internationalLaws = [
    {
      title: "🇺🇳 UN Cybercrime Convention",
      level: "INTERNATIONAL",
      provisions: [
        "Criminalization of state-sponsored hacking",
        "Extradition protocols for cyber operatives",
        "International cooperation mechanisms",
        "Sanctions for non-compliant nations"
      ],
      enforcement: "UN Security Council resolutions + ICC jurisdiction",
      cases: ["UNSCR 2341 (2017) on state cyber accountability"]
    },
    {
      title: "🇺🇸 US - CFAA & EO 13694",
      level: "NATIONAL",
      provisions: [
        "Executive Order 13694 - sanctions regime",
        "Computer Fraud and Abuse Act enhancements",
        "Countering America's Adversaries Through Sanctions Act",
        "Department of Justice indictments of state actors"
      ],
      enforcement: "Economic sanctions + criminal indictments",
      cases: ["DOJ vs GRU Unit 26165", "Treasury sanctions on APT groups"]
    },
    {
      title: "🇪🇺 EU Cyber Diplomacy Toolbox",
      level: "REGIONAL",
      provisions: [
        "EU Framework for Joint Diplomatic Response",
        "Restrictive measures against cyber attackers",
        "Cyber sanctions regime",
        "Collective attribution mechanisms"
      ],
      enforcement: "EU-wide sanctions + diplomatic measures",
      cases: ["EU sanctions on Chinese MSS officers", "Restrictions on Russian GRU"]
    },
    {
      title: "🌐 NATO Article 5 Considerations",
      level: "DEFENSIVE",
      provisions: [
        "Collective defense cyber attacks",
        "Threshold for armed attack designation",
        "Proportional response protocols",
        "Intelligence sharing agreements"
      ],
      enforcement: "Military response + collective security",
      cases: ["Tallinn Manual 2.0", "NATO cyber defense policy"]
    }
  ];

  const famousOperations = [
    {
      name: "Operation Olympic Games",
      actors: "NSA/CIA + Israeli Unit 8200",
      target: "Iranian nuclear facilities",
      consequence: "Stuxnet worm - first cyber weapon",
      legal: "Precedent for offensive cyber operations"
    },
    {
      name: "APT29 (Cozy Bear)",
      actors: "Russian SVR",
      target: "US political systems",
      consequence: "Election interference indictments",
      legal: "Multiple GRU officer indictments"
    },
    {
      name: "Operation Cloud Hopper",
      actors: "Chinese MSS",
      target: "Global MSP networks",
      consequence: "Economic espionage charges",
      legal: "DOJ's China Initiative cases"
    },
    {
      name: "Lazarus Group",
      actors: "North Korean RGB",
      target: "Financial institutions",
      consequence: "UN sanctions + FBI most wanted",
      legal: "Economic terrorism charges"
    }
  ];

  const legalConsequences = [
    {
      level: "INDIVIDUAL",
      consequences: [
        "International arrest warrants (Interpol Red Notice)",
        "Extradition to facing countries",
        "Asset freezes and travel bans",
        "Lifetime monitoring and restrictions"
      ],
      examples: ["GRU officers indicted in US courts", "Chinese hackers extradited"]
    },
    {
      level: "STATE",
      consequences: [
        "Economic sanctions and trade restrictions",
        "Diplomatic expulsions and embargoes",
        "International court proceedings (ICJ)",
        "Collective security responses"
      ],
      examples: ["Russian sanctions after NotPetya", "Iranian cyber sanctions"]
    },
    {
      level: "CORPORATE",
      consequences: [
        "Supply chain restrictions (Entity List)",
        "Technology export controls",
        "Financial transaction blocking",
        "Global business isolation"
      ],
      examples: ["Huawei restrictions", "Chinese tech company sanctions"]
    }
  ];

  const protectiveFrameworks = [
    {
      framework: "NIST Cybersecurity Framework",
      focus: "Critical infrastructure protection",
      measures: [
        "Identify state-sponsored TTPs",
        "Protect with advanced threat intelligence",
        "Detect nation-state activity",
        "Respond with coordinated protocols"
      ]
    },
    {
      framework: "EU NIS Directive",
      focus: "Cross-border cooperation",
      measures: [
        "Mandatory incident reporting",
        "Security requirements for operators",
        "Information sharing mechanisms",
        "Coordinated response plans"
      ]
    },
    {
      framework: "US CISA Shields Up",
      focus: "National defense posture",
      measures: [
        "Enhanced monitoring and detection",
        "Public-private partnership",
        "Threat intelligence sharing",
        "Incident response coordination"
      ]
    }
  ];

  return (
    <section ref={sectionRef} className="state-sponsored-page">
      {/* Intelligence Background Elements */}
      <div className="intelligence-background">
        <div className="world-map"></div>
        <div className="map-pulse pulse-1"></div>
        <div className="map-pulse pulse-2"></div>
        <div className="map-pulse pulse-3"></div>
        
        <div className="radar-dish">
          <div className="radar-sweep"></div>
        </div>
        
        <div className="satellite">🛰️</div>
        
        <div className="data-streams">
          {Array.from({ length: 10 }, (_, i) => (
            <div key={i} className="data-stream">
              {i % 2 === 0 ? "0101010101" : "1010101010"}
            </div>
          ))}
        </div>
      </div>

      <div className="classified-stamp">TOP SECRET//SI//TK//NOFORN</div>

      <div className="container">
        {/* Header Section */}
        <div className="header-section">
          <div className="title-container">
            <h1 ref={titleRef} className="main-title"></h1>
            <div className="clearance-badge">TS//SCI//TK</div>
          </div>
          <p ref={subtitleRef} className="subtitle">
            The Highest Level of Cyber Conflict and International Law
          </p>
          <div className="threat-level">
            <div className="threat-meter">
              <div className="threat-fill" style={{ width: '95%' }}>
                <div className="threat-glow"></div>
              </div>
              <span className="threat-label">CRITICAL THREAT LEVEL</span>
              <span className="threat-code">NATION-STATE ACTOR</span>
            </div>
          </div>
        </div>

        {/* Tab Navigation - Intelligence Style */}
        <div className="tab-navigation">
          <button 
            className={`tab-btn ${activeTab === 'laws' ? 'active' : ''}`}
            onClick={() => setActiveTab('laws')}
          >
            📜 International Laws
          </button>
          <button 
            className={`tab-btn ${activeTab === 'operations' ? 'active' : ''}`}
            onClick={() => setActiveTab('operations')}
          >
            🎯 Known Operations
          </button>
          <button 
            className={`tab-btn ${activeTab === 'consequences' ? 'active' : ''}`}
            onClick={() => setActiveTab('consequences')}
          >
            ⚖️ Legal Consequences
          </button>
          <button 
            className={`tab-btn ${activeTab === 'protection' ? 'active' : ''}`}
            onClick={() => setActiveTab('protection')}
          >
            🛡️ Defense Frameworks
          </button>
        </div>

        {/* Tab Content - Intelligence Dossier Style */}
        <div className="tab-content">
          {activeTab === 'laws' && (
            <div className="laws-section">
              <h2 className="section-title">📜 International Legal Frameworks</h2>
              <div className="dossier-grid">
                {internationalLaws.map((law, index) => (
                  <div
                    key={index}
                    ref={el => cardsRef.current[index] = el}
                    className="dossier-card"
                  >
                    <div className="dossier-header">
                      <span className="clearance-level">TOP SECRET</span>
                      <h3>{law.title}</h3>
                      <span className="law-level">{law.level}</span>
                    </div>
                    
                    <div className="dossier-content">
                      <div className="intel-section">
                        <h4>📋 Key Provisions:</h4>
                        <ul>
                          {law.provisions.map((provision, i) => (
                            <li key={i}>{provision}</li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="intel-section">
                        <h4>⚡ Enforcement Mechanisms:</h4>
                        <p className="enforcement-text">{law.enforcement}</p>
                      </div>
                      
                      {law.cases && (
                        <div className="intel-section">
                          <h4>📌 Reference Cases:</h4>
                          <ul>
                            {law.cases.map((caseItem, i) => (
                              <li key={i}>{caseItem}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                    
                    <div className="dossier-footer">
                      <span className="classification">CLASSIFIED</span>
                      <span className="distribution">LIMITED DISTRIBUTION</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'operations' && (
            <div className="operations-section">
              <h2 className="section-title">🎯 Declassified Operations</h2>
              <div className="operations-grid">
                {famousOperations.map((op, index) => (
                  <div
                    key={index}
                    ref={el => cardsRef.current[index + 4] = el}
                    className="operation-card"
                  >
                    <div className="op-header">
                      <span className="op-codename">{op.name}</span>
                      <span className="op-threat">APT</span>
                    </div>
                    
                    <div className="op-content">
                      <div className="op-info">
                        <span className="info-label">Actors:</span>
                        <span className="info-value">{op.actors}</span>
                      </div>
                      
                      <div className="op-info">
                        <span className="info-label">Target:</span>
                        <span className="info-value">{op.target}</span>
                      </div>
                      
                      <div className="op-info">
                        <span className="info-label">Impact:</span>
                        <span className="info-value">{op.consequence}</span>
                      </div>
                      
                      <div className="op-info">
                        <span className="info-label">Legal Status:</span>
                        <span className="info-value legal-status">{op.legal}</span>
                      </div>
                    </div>
                    
                    <div className="op-footer">
                      <span className="op-classification">SECRET//NOFORN</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'consequences' && (
            <div className="consequences-section">
              <h2 className="section-title">⚖️ Multi-Level Consequences</h2>
              <div className="consequences-grid">
                {legalConsequences.map((item, index) => (
                  <div
                    key={index}
                    ref={el => cardsRef.current[index + 8] = el}
                    className="consequence-card"
                  >
                    <div className="consequence-header">
                      <h3>{item.level}</h3>
                      <span className="severity-level">SEVERE</span>
                    </div>
                    
                    <div className="consequence-content">
                      <h4>📋 Direct Consequences:</h4>
                      <ul>
                        {item.consequences.map((consequence, i) => (
                          <li key={i}>{consequence}</li>
                        ))}
                      </ul>
                      
                      <div className="case-examples">
                        <h4>📌 Documented Examples:</h4>
                        <ul>
                          {item.examples.map((example, i) => (
                            <li key={i}>{example}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    
                    <div className="consequence-footer">
                      <span className="impact-assessment">HIGH IMPACT</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'protection' && (
            <div className="protection-section">
              <h2 className="section-title">🛡️ National Defense Frameworks</h2>
              <div className="protection-grid">
                {protectiveFrameworks.map((framework, index) => (
                  <div
                    key={index}
                    ref={el => cardsRef.current[index + 11] = el}
                    className="framework-card"
                  >
                    <div className="framework-header">
                      <h3>{framework.framework}</h3>
                      <span className="framework-type">OFFICIAL USE</span>
                    </div>
                    
                    <div className="framework-content">
                      <div className="focus-area">
                        <span className="focus-label">Primary Focus:</span>
                        <span className="focus-value">{framework.focus}</span>
                      </div>
                      
                      <div className="measures-list">
                        <h4>🛡️ Key Protective Measures:</h4>
                        <ul>
                          {framework.measures.map((measure, i) => (
                            <li key={i}>{measure}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    
                    <div className="framework-footer">
                      <span className="implementation">MANDATORY IMPLEMENTATION</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Critical Alert */}
        <div className="critical-alert">
          <div className="alert-glow"></div>
          <div className="alert-content">
            <span className="alert-icon">🚨</span>
            <h3>IMMINENT THREAT ADVISORY</h3>
            <p>
              State-sponsored hacking represents the highest level of cyber threat. 
              These operations are conducted with nation-state resources and are considered 
              acts of cyber warfare under international law. Response requires coordinated 
              government and international action.
            </p>
            <div className="alert-stats">
              <div className="alert-stat">
                <span className="stat-value">100+</span>
                <span className="stat-label">Active APT Groups</span>
              </div>
              <div className="alert-stat">
                <span className="stat-value">$2T+</span>
                <span className="stat-label">Annual Economic Impact</span>
              </div>
              <div className="alert-stat">
                <span className="stat-value">50+</span>
                <span className="stat-label">Nations Engaged</span>
              </div>
            </div>
          </div>
        </div>

        {/* Response Protocols */}
        <div className="response-section">
          <h2 className="section-title">⚡ Immediate Response Protocols</h2>
          <div className="protocols-grid">
            <div className="protocol-card">
              <span className="protocol-icon">📞</span>
              <h4>Report to Authorities</h4>
              <p>Immediately contact national cyber authorities (CISA, NCSC, etc.)</p>
            </div>
            <div className="protocol-card">
              <span className="protocol-icon">🔒</span>
              <h4>Preserve Evidence</h4>
              <p>Maintain forensic integrity for international investigation</p>
            </div>
            <div className="protocol-card">
              <span className="protocol-icon">🌐</span>
              <h4>International Coordination</h4>
              <p>Activate cross-border cooperation mechanisms</p>
            </div>
            <div className="protocol-card">
              <span className="protocol-icon">⚖️</span>
              <h4>Legal Proceedings</h4>
              <p>Initiate sanctions and international legal action</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StateSponsored;