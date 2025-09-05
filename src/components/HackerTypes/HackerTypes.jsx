import { useEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { useNavigate } from 'react-router-dom'
import styles from './HackerTypes.module.css'

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin)

const HackerTypes = () => {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const cardsRef = useRef([])
  const [activeCard, setActiveCard] = useState(null)
  const navigate = useNavigate()

  const addToRefs = useCallback((el) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current.push(el);
    }
  }, []);

  const hackerTypes = [
    {
      title: "White Hat Hackers",
      description: "Ethical hackers who work to strengthen security systems. They identify vulnerabilities with permission to help organizations improve their defenses.",
      icon: "👨‍💻",
      color: "#4ade80",
      traits: ["Ethical", "Security-focused", "Authorized"],
      path: "/white-hat"
    },
    {
      title: "Black Hat Hackers",
      description: "Malicious hackers who exploit vulnerabilities for personal gain or to cause damage. Their activities are illegal and harmful to individuals and organizations.",
      icon: "🕵️",
      color: "#ef4444",
      traits: ["Malicious", "Illegal", "Self-serving"],
      path: "/black-hat"
    },
    {
      title: "Grey Hat Hackers",
      description: "A blend of both white and black hat hackers. They may exploit systems without permission but often disclose vulnerabilities afterward.",
      icon: "🎭",
      color: "#a3a3a3",
      traits: ["Mixed motives", "Unauthorized access", "Often disclose vulnerabilities"],
      path: "/gray-hat"
    },
    {
      title: "Script Kiddies",
      description: "Inexperienced hackers who use pre-written scripts and tools without deep understanding of how they work. Often cause damage unintentionally.",
      icon: "👦",
      color: "#f59e0b",
      traits: ["Inexperienced", "Uses pre-made tools", "Often careless"],
      path: "/script-kiddies"
    },
    {
      title: "Hacktivists",
      description: "Hackers motivated by political or social causes. They target organizations or governments to promote their agenda or raise awareness.",
      icon: "✊",
      color: "#3b82f6",
      traits: ["Politically motivated", "Seeks attention", "Cause-oriented"],
      path: "/hacktivists"
    },
    {
      title: "State-Sponsored Hackers",
      description: "Highly skilled hackers employed by governments to conduct cyber espionage, sabotage, or information warfare against other nations.",
      icon: "🏢",
      color: "#6366f1",
      traits: ["Government-backed", "Highly skilled", "National interest agenda"],
      path: "/state-sponsored"
    },
    {
      title: "About us",
      description: "Learn more about our mission and team behind this platform.",
      icon: "👥",
      color: "#8b5cf6",
      traits: ["Transparent", "Educational", "Community-driven"],
      path: "/about"
    },
    {
      title: "Career Opportunities",
      description: "Explore exciting career paths with us and become a part of our growing team.",
      icon: "💼",
      color: "#8b5cf6",
      traits: ["Growth-oriented", "Innovative", "Team-focused"],
      path: "/Carrier"
    },

  ]

  const handleCardHover = (index) => {
    setActiveCard(index)
    // Add any hover animation logic here
  }

  const handleCardHoverOut = (index) => {
    setActiveCard(null)
    // Add any hover out animation logic here
  }

  const handleLearnMore = (path) => {
    navigate(path)
  }

  // Add your GSAP animations here if needed
  useEffect(() => {
    // Your animation code using cardsRef.current
  }, [])

  return (
    <section ref={sectionRef} className={styles.hackerTypes}>
      <div className="container">
        <h2 ref={titleRef} className={styles.sectionTitle}>Types of Hackers</h2>
        <p className={styles.sectionSubtitle}>Explore the different categories of hackers and their motivations</p>

        <div className={styles.cardsContainer}>
          {hackerTypes.map((type, index) => (
            <div
              key={index}
              ref={addToRefs}
              className={styles.card}
              onMouseEnter={() => handleCardHover(index)}
              onMouseLeave={() => handleCardHoverOut(index)}
              style={{
                '--accent-color': type.color,
                zIndex: activeCard === index ? 10 : 1
              }}
            >
              <div className={styles.cardHeader}>
                <div className={styles.cardIcon} style={{ backgroundColor: `${type.color}20` }}>
                  {type.icon}
                </div>
                <h3 className={styles.cardTitle}>{type.title}</h3>
              </div>

              <p className={styles.cardDescription}>{type.description}</p>

              <div className={styles.traits}>
                {type.traits.map((trait, i) => (
                  <span key={i} className={styles.trait}>{trait}</span>
                ))}
              </div>

              <div className={styles.cardFooter}>
                <button
                  className={styles.learnMoreBtn}
                  onClick={() => handleLearnMore(type.path)}
                >
                  Learn More
                </button>
              </div>

              <div className={styles.cardGlow} style={{ backgroundColor: type.color }} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HackerTypes