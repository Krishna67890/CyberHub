import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './BlackHat.css';

const BlackHat = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const warningRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Title animation
    gsap.fromTo(titleRef.current, 
      { opacity: 0, y: -50 },
      { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
    );

    // Warning pulse animation
    gsap.to(warningRef.current, {
      scale: 1.05,
      duration: 0.5,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut"
    });

    // Cards animation
    gsap.fromTo(cardsRef.current,
      { opacity: 0, y: 100 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.2,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Continuous glow animation for warning
    gsap.to(".warning-glow", {
      opacity: 0.3,
      duration: 1.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  }, []);

  const protectiveMeasures = [
    {
      title: "🛡️ Strong Passwords",
      tip: "Use unique, complex passwords for each account and enable 2FA"
    },
    {
      title: "🔒 Regular Updates",
      tip: "Keep all software and systems updated with latest security patches"
    },
    {
      title: "📧 Email Safety",
      tip: "Never click suspicious links or download attachments from unknown sources"
    },
    {
      title: "💾 Data Backup",
      tip: "Regularly backup important data to secure cloud or external storage"
    },
    {
      title: "🔍 Monitor Accounts",
      tip: "Regularly check bank statements and online accounts for suspicious activity"
    },
    {
      title: "🛡️ Use Antivirus",
      tip: "Install reputable antivirus and firewall protection"
    }
  ];

  return (
    <section ref={sectionRef} className="blackhat-page">
      <div className="container">
        {/* Warning Header */}
        <div ref={warningRef} className="warning-banner">
          <div className="warning-glow"></div>
          <div className="warning-content">
            <span className="warning-icon">⚠️</span>
            <h1 ref={titleRef} className="warning-title">
              BLACK HAT HACKERS: ILLEGAL & DANGEROUS
            </h1>
            <p className="warning-subtitle">
              Engaging with or supporting Black Hat activities is a criminal offense
            </p>
          </div>
        </div>

        {/* Legal Information */}
        <div className="legal-section">
          <h2 className="legal-title">🚨 Legal Consequences</h2>
          <div className="legal-cards">
            <div className="legal-card criminal">
              <h3>🔒 Criminal Charges</h3>
              <ul>
                <li>Computer Fraud and Abuse Act violations</li>
                <li>Identity theft charges</li>
                <li>Wire fraud convictions</li>
                <li>Up to 20 years imprisonment</li>
              </ul>
            </div>

            <div className="legal-card financial">
              <h3>💸 Financial Penalties</h3>
              <ul>
                <li>Fines up to $500,000</li>
                <li>Asset seizure</li>
                <li>Civil lawsuits from victims</li>
                <li>Restitution payments</li>
              </ul>
            </div>

            <div className="legal-card career">
              <h3>🚫 Career Impact</h3>
              <ul>
                <li>Permanent criminal record</li>
                <li>Loss of professional licenses</li>
                <li>Employment bans in tech</li>
                <li>International travel restrictions</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Protective Measures */}
        <div className="protection-section">
          <h2 className="protection-title">🛡️ How to Protect Yourself</h2>
          <div className="protection-grid">
            {protectiveMeasures.map((measure, index) => (
              <div
                key={index}
                ref={el => cardsRef.current[index] = el}
                className="protection-card"
              >
                <h4>{measure.title}</h4>
                <p>{measure.tip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="emergency-section">
          <h2 className="emergency-title">🚨 If You've Been Hacked</h2>
          <div className="emergency-steps">
            <div className="emergency-step">
              <span className="step-number">1</span>
              <p>Disconnect from internet immediately</p>
            </div>
            <div className="emergency-step">
              <span className="step-number">2</span>
              <p>Contact your bank and credit agencies</p>
            </div>
            <div className="emergency-step">
              <span className="step-number">3</span>
              <p>Report to FBI IC3 (Internet Crime Complaint Center)</p>
            </div>
            <div className="emergency-step">
              <span className="step-number">4</span>
              <p>Contact local law enforcement</p>
            </div>
          </div>
        </div>

        {/* Ethical Alternative */}
        <div className="ethical-section">
          <h2 className="ethical-title">✅ Choose Ethical Hacking</h2>
          <p className="ethical-text">
            Consider becoming a <strong>White Hat Hacker</strong> - use your skills legally 
            to protect organizations and earn a legitimate income through bug bounty programs 
            and cybersecurity careers.
          </p>
          <button className="ethical-button">
            Learn About Ethical Hacking
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlackHat;