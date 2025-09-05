import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { TextPlugin } from 'gsap/TextPlugin';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

gsap.registerPlugin(TextPlugin, MotionPathPlugin);

const Hero = ({ scrollToSection, sectionRefs }) => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonRef = useRef(null);
  const particlesRef = useRef(null);
  const backgroundRef = useRef(null);
  const [animatedTextIndex, setAnimatedTextIndex] = useState(0);

  const animatedTexts = [
    "Cybersecurity Information Hub",
    "Ethical Hacking Resources",
    "Security Tools & Techniques",
    "Cyber Protection Strategies"
  ];

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Create a master timeline
      const tl = gsap.timeline();

      // Animate background elements first
      if (backgroundRef.current) {
        tl.fromTo(backgroundRef.current, 
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 2, ease: "power2.out" }
        );
      }

      // Animate particles
      if (particlesRef.current && particlesRef.current.children) {
        const particles = Array.from(particlesRef.current.children);
        if (particles.length > 0) {
          gsap.fromTo(particles, 
            {
              opacity: 0,
              scale: 0
            },
            {
              opacity: 1,
              scale: 1,
              duration: 1.5,
              stagger: 0.1,
              ease: "back.out(1.7)",
              delay: 0.5
            }
          );

          // Continuous animation for particles
          particles.forEach((particle, index) => {
            gsap.to(particle, {
              y: index % 2 === 0 ? -20 : 20,
              x: index % 3 === 0 ? -15 : 15,
              rotation: index % 2 === 0 ? -10 : 10,
              duration: 3 + index * 0.5,
              repeat: -1,
              yoyo: true,
              ease: "sine.inOut",
              delay: index * 0.2
            });
          });
        }
      }

      // Title animation with typed effect
      if (titleRef.current) {
        tl.to(titleRef.current, {
          duration: 2,
          text: {
            value: animatedTexts[0],
            speed: 1,
            delimiter: ""
          },
          ease: "none",
          onComplete: () => {
            // Start cycling through texts
            animateTextCycle();
          }
        });
      }

      // Subtitle animation
      if (subtitleRef.current) {
        tl.fromTo(subtitleRef.current, 
          {
            y: 50,
            opacity: 0,
            rotationX: 90
          },
          {
            y: 0,
            opacity: 1,
            rotationX: 0,
            duration: 1.5,
            ease: "back.out(1.7)"
          },
          "-=1"
        );
      }

      // Button animation with glow effect
      if (buttonRef.current) {
        tl.fromTo(buttonRef.current, 
          {
            y: 30,
            opacity: 0,
            scale: 0.8
          },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1,
            ease: "elastic.out(1, 0.8)"
          },
          "-=0.5"
        );

        // Continuous button animation
        gsap.to(buttonRef.current, {
          y: -5,
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 3
        });

        // Add a subtle glow pulse to the button
        gsap.to(buttonRef.current, {
          boxShadow: "0 0 20px 5px rgba(74, 222, 128, 0.5)",
          duration: 2,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut"
        });
      }

    }, heroRef);

    return () => ctx.revert();
  }, []);

  const animateTextCycle = () => {
    if (!titleRef.current) return;
    
    const cycleTl = gsap.timeline({ repeat: -1 });
    
    animatedTexts.forEach((text, index) => {
      if (index === 0) return; // Skip the first one as it's already displayed
      
      cycleTl.to(titleRef.current, {
        duration: 0.5,
        opacity: 0,
        y: -20,
        ease: "power1.in",
        onComplete: () => {
          setAnimatedTextIndex(index);
        }
      })
      .set(titleRef.current, { text: animatedTexts[index] })
      .to(titleRef.current, {
        duration: 0.8,
        opacity: 1,
        y: 0,
        ease: "power2.out"
      })
      .to({}, { duration: 3 }); // Pause between animations
    });
  };

  const handleButtonHover = () => {
    if (!buttonRef.current) return;
    
    gsap.to(buttonRef.current, {
      scale: 1.05,
      boxShadow: "0 0 25px 8px rgba(74, 222, 128, 0.7)",
      duration: 0.3,
      ease: "power2.out"
    });
  };

  const handleButtonHoverOut = () => {
    if (!buttonRef.current) return;
    
    gsap.to(buttonRef.current, {
      scale: 1,
      boxShadow: "0 0 20px 5px rgba(74, 222, 128, 0.5)",
      duration: 0.3,
      ease: "power2.out"
    });
  };

  // Inline styles
  const styles = {
    hero: {
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
      color: 'white',
      textAlign: 'center',
      padding: '2rem'
    },
    heroBackground: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      background: 'radial-gradient(circle at 50% 50%, rgba(29, 78, 216, 0.15) 0%, transparent 50%)',
      zIndex: 1
    },
    container: {
      width: '100%',
      maxWidth: '1200px',
      margin: '0 auto',
      padding: '0 1rem',
      position: 'relative',
      zIndex: 3
    },
    heroContent: {
      maxWidth: '800px',
      margin: '0 auto'
    },
    heroTitle: {
      fontSize: '3.5rem',
      fontWeight: 800,
      marginBottom: '1.5rem',
      lineHeight: 1.2,
      background: 'linear-gradient(to right, #60a5fa, #34d399)',
      WebkitBackgroundClip: 'text',
      backgroundClip: 'text',
      color: 'transparent',
      position: 'relative'
    },
    heroSubtitle: {
      fontSize: '1.25rem',
      marginBottom: '2.5rem',
      opacity: 0.9,
      lineHeight: 1.6,
      maxWidth: '600px',
      marginLeft: 'auto',
      marginRight: 'auto'
    },
    heroBtn: {
      position: 'relative',
      background: 'linear-gradient(90deg, #3b82f6 0%, #10b981 100%)',
      border: 'none',
      borderRadius: '50px',
      padding: '1rem 2.5rem',
      fontSize: '1.1rem',
      fontWeight: 600,
      color: 'white',
      cursor: 'pointer',
      overflow: 'hidden',
      transition: 'all 0.3s ease',
      zIndex: 2
    },
    btnText: {
      position: 'relative',
      zIndex: 2
    },
    btnGlow: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      borderRadius: '50px',
      background: 'transparent',
      zIndex: 1
    },
    particles: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      zIndex: 2,
      pointerEvents: 'none'
    },
    particle: {
      position: 'absolute',
      width: '8px',
      height: '8px',
      borderRadius: '50%',
      background: 'linear-gradient(45deg, #60a5fa, #34d399)',
      opacity: 0.6
    },
    scrollIndicator: {
      position: 'absolute',
      bottom: '30px',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 3
    },
    scrollArrow: {
      width: '20px',
      height: '20px',
      borderRight: '3px solid #60a5fa',
      borderBottom: '3px solid #60a5fa',
      transform: 'rotate(45deg)',
      animation: 'scrollBounce 2s infinite'
    },
    // Media queries as objects
    mediaQueries: {
      tablet: '@media (max-width: 768px)',
      mobile: '@media (max-width: 480px)'
    }
  };

  // Generate particle positions
  const particlePositions = [
    { top: '20%', left: '10%' },
    { top: '60%', left: '5%' },
    { top: '80%', left: '15%' },
    { top: '10%', left: '25%' },
    { top: '40%', left: '20%' },
    { top: '70%', left: '30%' },
    { top: '30%', left: '40%' },
    { top: '90%', left: '35%' },
    { top: '50%', left: '50%' },
    { top: '20%', left: '60%' },
    { top: '65%', left: '65%' },
    { top: '35%', left: '75%' },
    { top: '75%', left: '80%' },
    { top: '45%', left: '90%' },
    { top: '15%', left: '85%' }
  ];

  return (
    <section ref={heroRef} style={styles.hero}>
      {/* Add CSS for animations */}
      <style>
        {`
          @keyframes scrollBounce {
            0%, 20%, 50%, 80%, 100% {
              transform: translateY(0) rotate(45deg);
            }
            40% {
              transform: translateY(-10px) rotate(45deg);
            }
            60% {
              transform: translateY(-5px) rotate(45deg);
            }
          }
          
          @media (max-width: 768px) {
            .hero-title {
              font-size: 2.5rem !important;
            }
            
            .hero-subtitle {
              font-size: 1.1rem !important;
            }
            
            .hero-btn {
              padding: 0.8rem 2rem !important;
              font-size: 1rem !important;
            }
          }
          
          @media (max-width: 480px) {
            .hero-title {
              font-size: 2rem !important;
            }
            
            .hero {
              padding: 1rem !important;
            }
          }
        `}
      </style>
      
      <div ref={backgroundRef} style={styles.heroBackground}></div>
      
      <div style={styles.particles} ref={particlesRef}>
        {particlePositions.map((position, i) => (
          <div 
            key={i} 
            style={{
              ...styles.particle,
              top: position.top,
              left: position.left
            }} 
          ></div>
        ))}
      </div>
      
      <div style={styles.container}>
        <div style={styles.heroContent}>
          <h1 ref={titleRef} style={styles.heroTitle} className="hero-title"></h1>
          <p ref={subtitleRef} style={styles.heroSubtitle} className="hero-subtitle">
            Your comprehensive resource for ethical hacking, cybersecurity tools, and protection strategies
          </p>
          <div>
            <button 
              ref={buttonRef}
              style={styles.heroBtn}
              className="hero-btn"
              onClick={() => scrollToSection(sectionRefs.hackerTypesRef)}
              onMouseEnter={handleButtonHover}
              onMouseLeave={handleButtonHoverOut}
            >
              <span style={styles.btnText}>Explore Now</span>
              <div style={styles.btnGlow}></div>
            </button>
          </div>
        </div>
      </div>
      
      <div style={styles.scrollIndicator}>
        <div style={styles.scrollArrow}></div>
      </div>
    </section>
  );
};

export default Hero;