import { useState, useEffect } from 'react';
import './TipsSection.css';

const LegalTipsSection = () => {
  const [activeTip, setActiveTip] = useState(0);
  const [visibleTips, setVisibleTips] = useState(3); // Number of tips visible based on screen size

  const legalTips = [
    {
      title: "Understand Your Legal Rights",
      description: "Familiarize yourself with your fundamental rights in different situations. Knowing your rights when interacting with law enforcement, in the workplace, or as a consumer can prevent potential legal issues.",
      icon: "⚖️"
    },
    {
      title: "Get Everything in Writing",
      description: "Oral agreements can be difficult to enforce. Always document important agreements in writing, including contracts, leases, and employment terms. Clear documentation prevents misunderstandings.",
      icon: "📝"
    },
    {
      title: "Consult a Lawyer Before Signing",
      description: "Have a legal professional review any important documents before you sign them. This is especially crucial for contracts, settlements, and legally binding agreements.",
      icon: "👨‍💼"
    },
    {
      title: "Keep Records Organized",
      description: "Maintain organized records of important documents, including contracts, receipts, correspondence, and legal papers. Good record-keeping is essential if disputes arise.",
      icon: "🗂️"
    },
    {
      title: "Know Statute of Limitations",
      description: "Be aware of time limits for taking legal action in different situations. Missing these deadlines can permanently bar your right to pursue a claim.",
      icon: "⏰"
    },
    {
      title: "Understand Liability Protection",
      description: "Consider appropriate business structures or insurance to protect personal assets from business liabilities or potential lawsuits.",
      icon: "🛡️"
    }
  ];

  // Handle responsive layout
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setVisibleTips(1);
      } else if (window.innerWidth < 1024) {
        setVisibleTips(2);
      } else {
        setVisibleTips(3);
      }
    };

    handleResize(); // Set initial value
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const nextTip = () => {
    if (activeTip + visibleTips < legalTips.length) {
      setActiveTip(activeTip + 1);
    }
  };

  const prevTip = () => {
    if (activeTip > 0) {
      setActiveTip(activeTip - 1);
    }
  };

  return (
    <section className="legal-tips-section">
      <div className="container">
        <h2 className="section-title animate-fade-in">Legal Best Practices</h2>
        <p className="section-subtitle">Essential tips to protect yourself legally</p>
        
        <div className="tips-container">
          <div className="tips-grid">
            {legalTips.slice(activeTip, activeTip + visibleTips).map((tip, index) => (
              <div 
                key={index} 
                className="tip-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="tip-icon">{tip.icon}</div>
                <h3 className="tip-title">{tip.title}</h3>
                <p className="tip-description">{tip.description}</p>
              </div>
            ))}
          </div>
          
          <div className="carousel-controls">
            <button 
              onClick={prevTip} 
              className="nav-button"
              disabled={activeTip === 0}
              aria-label="Previous tips"
            >
              ←
            </button>
            <div className="indicators">
              {Array.from({ length: Math.ceil(legalTips.length / visibleTips) }).map((_, index) => (
                <button
                  key={index}
                  className={`indicator ${index === Math.floor(activeTip / visibleTips) ? 'active' : ''}`}
                  onClick={() => setActiveTip(index * visibleTips)}
                  aria-label={`Go to tips group ${index + 1}`}
                />
              ))}
            </div>
            <button 
              onClick={nextTip} 
              className="nav-button"
              disabled={activeTip + visibleTips >= legalTips.length}
              aria-label="Next tips"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LegalTipsSection;