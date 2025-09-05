import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import styles from './Header.module.css'

gsap.registerPlugin(ScrollTrigger)

const Header = ({ scrollToSection, sectionRefs }) => {
  const headerRef = useRef(null)
  const logoRef = useRef(null)
  const navRef = useRef(null)
  const hamburgerRef = useRef(null)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Logo animation with color change
      gsap.fromTo(logoRef.current, 
        { 
          opacity: 0, 
          x: -50,
          color: "#3b82f6"
        },
        {
          opacity: 1,
          x: 0,
          color: "#4ade80",
          duration: 1.2,
          ease: "elastic.out(1, 0.8)",
          delay: 0.3
        }
      )

      // Animate nav items with stagger effect
      gsap.fromTo(navRef.current.children, 
        {
          opacity: 0,
          y: -30,
          scale: 0.8
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "back.out(1.7)",
          delay: 0.5
        }
      )

      // Header background change on scroll
      gsap.to(headerRef.current, {
        backgroundColor: "rgba(15, 23, 42, 0.95)",
        backdropFilter: "blur(10px)",
        duration: 0.5,
        scrollTrigger: {
          trigger: document.body,
          start: "100px top",
          toggleActions: "play reverse play reverse"
        }
      })

      // Continuous subtle animation for logo
      gsap.to(logoRef.current, {
        y: -2,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      })

    }, headerRef)

    return () => ctx.revert()
  }, [])

  useEffect(() => {
    // Handle menu animations when toggled
    if (isMenuOpen) {
      gsap.to(navRef.current, {
        x: 0,
        opacity: 1,
        duration: 0.5,
        ease: "power3.out"
      })
      gsap.to(hamburgerRef.current, {
        rotation: 90,
        duration: 0.3
      })
    } else {
      gsap.to(navRef.current, {
        x: "100%",
        opacity: 0,
        duration: 0.5,
        ease: "power3.in"
      })
      gsap.to(hamburgerRef.current, {
        rotation: 0,
        duration: 0.3
      })
    }
  }, [isMenuOpen])

  const handleNavClick = (sectionRef) => {
    scrollToSection(sectionRef)
    
    // Close mobile menu if open
    if (isMenuOpen) {
      setIsMenuOpen(false)
    }
  }

  const handleNavHover = (e) => {
    gsap.to(e.target, {
      y: -3,
      color: "#4ade80",
      duration: 0.3,
      ease: "power2.out"
    })
  }

  const handleNavHoverOut = (e) => {
    gsap.to(e.target, {
      y: 0,
      color: "#e5e7eb",
      duration: 0.3,
      ease: "power2.out"
    })
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header ref={headerRef} className={styles.header}>
      <div className="container">
        <div className={styles.headerContent}>
          <div ref={logoRef} className={styles.logo}>
            <span className={styles.logoText}>CyberHub</span>
            <div className={styles.logoGlow} />
          </div>
          
          <button 
            ref={hamburgerRef}
            className={styles.hamburger}
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          
          <nav ref={navRef} className={styles.nav}>
            <button 
              onClick={() => handleNavClick(sectionRefs.hackerTypesRef)}
              onMouseEnter={handleNavHover}
              onMouseLeave={handleNavHoverOut}
              className={styles.navItem}
            >
              <span className={styles.navText}>Hacker Types</span>
              <div className={styles.navUnderline}></div>
            </button>
            <button 
              onClick={() => handleNavClick(sectionRefs.toolsRef)}
              onMouseEnter={handleNavHover}
              onMouseLeave={handleNavHoverOut}
              className={styles.navItem}
            >
              <span className={styles.navText}>Tools</span>
              <div className={styles.navUnderline}></div>
            </button>
            <button 
              onClick={() => handleNavClick(sectionRefs.tipsRef)}
              onMouseEnter={handleNavHover}
              onMouseLeave={handleNavHoverOut}
              className={styles.navItem}
            >
              <span className={styles.navText}>Security Tips</span>
              <div className={styles.navUnderline}></div>
            </button>
            <button 
              onClick={() => handleNavClick(sectionRefs.aboutRef)}
              onMouseEnter={handleNavHover}
              onMouseLeave={handleNavHoverOut}
              className={styles.navItem}
            >
              <span className={styles.navText}>About</span>
              <div className={styles.navUnderline}></div>
            </button>
          </nav>
        </div>
      </div>
    </header>
  )
}

export default Header