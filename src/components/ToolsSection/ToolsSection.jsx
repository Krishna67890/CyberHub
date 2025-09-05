import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './ToolsSection.module.css'

gsap.registerPlugin(ScrollTrigger)

const ToolsSection = () => {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const toolsRef = useRef([])

  const tools = [
    {
      name: "Nmap",
      category: "Network Scanning",
      description: "Network mapper for discovery and security auditing. Essential for network inventory and monitoring host availability.",
      icon: "🔍"
    },
    {
      name: "Wireshark",
      category: "Packet Analysis",
      description: "Network protocol analyzer for troubleshooting and analysis. Captures and interactively browses traffic running on a network.",
      icon: "📡"
    },
    {
      name: "Metasploit",
      category: "Penetration Testing",
      description: "Vulnerability exploitation and development framework. Helps security teams verify vulnerabilities and manage security assessments.",
      icon: "⚔️"
    },
    {
      name: "Burp Suite",
      category: "Web Application Testing",
      description: "Platform for security testing of web applications. Provides various tools with seamless communication between them.",
      icon: "🕸️"
    },
    {
      name: "John the Ripper",
      category: "Password Cracking",
      description: "Fast password cracker currently available for many flavors of Unix, Windows, DOS, and OpenVMS.",
      icon: "🔑"
    },
    {
      name: "Aircrack-ng",
      category: "Wi-Fi Security",
      description: "Suite of tools to assess WiFi network security. Focuses on monitoring, attacking, testing and cracking.",
      icon: "📶"
    }
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(titleRef.current, {
        opacity: 0,
        y: 50,
        duration: 1,
        scrollTrigger: {
          trigger: titleRef.current,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      })

      toolsRef.current.forEach((tool, index) => {
        gsap.from(tool, {
          opacity: 0,
          x: index % 2 === 0 ? -100 : 100,
          duration: 1,
          delay: index * 0.1,
          scrollTrigger: {
            trigger: tool,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const addToRefs = (el) => {
    if (el && !toolsRef.current.includes(el)) {
      toolsRef.current.push(el)
    }
  }

  return (
    <section ref={sectionRef} className={styles.toolsSection}>
      <div className="container">
        <h2 ref={titleRef} className="section-title">Essential Cybersecurity Tools</h2>
        <div className={styles.toolsContainer}>
          {tools.map((tool, index) => (
            <div 
              key={index} 
              ref={addToRefs} 
              className={styles.toolCard}
            >
              <div className={styles.toolIcon}>{tool.icon}</div>
              <div className={styles.toolContent}>
                <h3 className={styles.toolName}>{tool.name}</h3>
                <span className={styles.toolCategory}>{tool.category}</span>
                <p className={styles.toolDescription}>{tool.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ToolsSection