import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';
import './ScriptKiddies.css'; // We'll create this CSS file

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

const ScriptKiddies = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const cardsRef = useRef([]);
  const [activeTab, setActiveTab] = useState('legal');

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation with bounce effect
      gsap.fromTo(titleRef.current,
        {
          opacity: 0,
          y: -100,
          scale: 0.5,
          rotation: -10
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          rotation: 0,
          duration: 1.5,
          ease: "elastic.out(1, 0.8)",
          delay: 0.5
        }
      );

      // Subtitle animation with typewriter effect
      const subtitleText = "Where Curiosity Meets Criminal Consequences";
      let subtitleChars = subtitleText.split('');
      let currentIndex = 0;
      
      const typeInterval = setInterval(() => {
        if (currentIndex < subtitleChars.length) {
          subtitleRef.current.textContent += subtitleChars[currentIndex];
          currentIndex++;
        } else {
          clearInterval(typeInterval);
        }
      }, 60);

      // Floating tool icons animation
      gsap.to(".tool-icon", {
        y: -25,
        rotation: 360,
        duration: 4,
        repeat: -1,
        yoyo: true,
        stagger: 0.2,
        ease: "sine.inOut"
      });

      // Cards animation with staggered entrance
      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.fromTo(card,
            {
              opacity: 0,
              y: 150,
              scale: 0.8,
              rotationX: -90
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              rotationX: 0,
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
        }
      });

      // Background elements motion path
      gsap.to(".floating-code", {
        motionPath: {
          path: [
            { x: 0, y: 0 },
            { x: 50, y: -30 },
            { x: 100, y: 0 },
            { x: 50, y: 30 },
            { x: 0, y: 0 }
          ],
          type: "cubic"
        },
        duration: 8,
        repeat: -1,
        ease: "sine.inOut"
      });

      // Continuous glow animation for warning
      gsap.to(".warning-glow", {
        opacity: 0.6,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });

    }, sectionRef);

    return () => ctx.revert();
  }, [activeTab]);

  
  return (
    <section ref={sectionRef} className="scriptkidies-page">
      {/* Animated Background Elements */}
      <div className="code-background">
        <div className="floating-code">{">_ hack.exe"}</div>
        <div className="floating-code">{"$ sudo rm -rf /"}</div>
        <div className="floating-code">{"password123"}</div>
      </div>

      <div className="tool-icon icon-1">💻</div>
      <div className="tool-icon icon-2">🔧</div>
      <div className="tool-icon icon-3">⚡</div>
      <div className="cursor-icon">👆</div>

      <div className="container">
        {/* Header Section */}
        <div className="header-section">
          <h1 ref={titleRef} className="main-title">
            SCRIPT KIDDIES: LEGAL REALITIES
          </h1>
          <p ref={subtitleRef} className="subtitle"></p>
          <div className="risk-meter">
            <div className="meter-fill" style={{ width: '75%' }}>
              <div className="meter-glow"></div>
            </div>
            <span className="meter-label">HIGH LEGAL RISK ZONE</span>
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
            className={`tab-btn ${activeTab === 'laws' ? 'active' : ''}`}
            onClick={() => setActiveTab('laws')}
          >
            📜 Cyber Laws
          </button>
          <button 
            className={`tab-btn ${activeTab === 'tools' ? 'active' : ''}`}
            onClick={() => setActiveTab('tools')}
          >
            🔧 Dangerous Tools
          </button>
          <button 
            className={`tab-btn ${activeTab === 'advice' ? 'active' : ''}`}
            onClick={() => setActiveTab('advice')}
          >
            🎯 Safe Learning
          </button>
          <button 
            className={`tab-btn ${activeTab === 'cases' ? 'active' : ''}`}
            onClick={() => setActiveTab('cases')}
          >
            📊 Real Cases
          </button>
        </div>

        {/* Tab Content */}
        <div className="tab-content">
          {activeTab === 'legal' && (
            <div className="legal-consequences">
              <h2 className="section-title">🚨 Serious Legal Consequences</h2>
              <div className="consequences-grid">
                {/* Content would go here */}
              </div>
            </div>
          )}

          {activeTab === 'laws' && (
            <div className="laws-section">
              <h2 className="section-title">📜 Key Cybersecurity Laws</h2>
              <div className="laws-grid">
                {/* Content would go here */}
              </div>
            </div>
          )}

          {activeTab === 'tools' && (
            <div className="tools-section">
              <h2 className="section-title">🔧 Commonly Misused Tools</h2>
              <div className="tools-grid">
                {/* Content would go here */}
              </div>
            </div>
          )}

          {activeTab === 'advice' && (
            <div className="advice-section">
              <h2 className="section-title">🎯 Safe & Legal Alternatives</h2>
              <div className="advice-grid">
                {/* Content would go here */}
              </div>
            </div>
          )}

          {activeTab === 'cases' && (
            <div className="cases-section">
              <h2 className="section-title">📊 Real-Life Cases</h2>
              <div className="cases-grid">
                {/* Content would go here */}
              </div>
            </div>
          )}
        </div>

        {/* Critical Warning */}
        <div className="critical-warning">
          <div className="warning-glow"></div>
          <div className="warning-content">
            <span className="warning-icon">🚨</span>
            <h3>Critical Warning for Young Hackers</h3>
            <p>
              Using hacking tools without understanding the legal consequences can destroy your future. 
              Law enforcement actively monitors hacking forums and tools.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ScriptKiddies;