import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import styles from './Footer.module.css';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function Footer() {
  const footerRef = useRef(null);
  const contentRef = useRef(null);
  const bottomRef = useRef(null);
  const [currentYear] = useState(new Date().getFullYear());

  // Handle link hover animations
  const handleLinkHover = (e) => {
    gsap.to(e.target, {
      scale: 1.05,
      color: '#4ade80',
      duration: 0.3
    });
  };

  const handleLinkHoverOut = (e) => {
    gsap.to(e.target, {
      scale: 1,
      color: '#e5e7eb',
      duration: 0.3
    });
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate footer entrance
      gsap.fromTo(footerRef.current, 
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top bottom",
            toggleActions: "play none none reverse"
          }
        }
      );
      
      // Animate content sections
      gsap.fromTo(`.${styles.footerSection}`, 
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          stagger: 0.2,
          duration: 0.8,
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
      
      // Animate bottom section
      gsap.fromTo(bottomRef.current, 
        { opacity: 0 },
        {
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: bottomRef.current,
            start: "top 90%",
            toggleActions: "play none none reverse"
          }
        }
      );
      
    }, footerRef); // scope the context to the footerRef

    return () => ctx.revert(); // cleanup
  }, []);

  return (
    <footer ref={footerRef} className={styles.footer}>
      <div className="container">
        <div ref={contentRef} className={styles.footerContent}>
          <div className={styles.footerSection}>
            <h3 className={styles.footerTitle}>CyberHub</h3>
            <p className={styles.footerDescription}>
              Your trusted resource for cybersecurity knowledge, ethical hacking information, and digital protection strategies.
            </p>
            <div className={styles.socialLinks}>
              <a href="#" className={styles.socialLink} 
                 onMouseEnter={handleLinkHover} 
                 onMouseLeave={handleLinkHoverOut}>
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className={styles.socialLink}
                 onMouseEnter={handleLinkHover} 
                 onMouseLeave={handleLinkHoverOut}>
                <i className="fab fa-linkedin"></i>
              </a>
              <a href="#" className={styles.socialLink}
                 onMouseEnter={handleLinkHover} 
                 onMouseLeave={handleLinkHoverOut}>
                <i className="fab fa-github"></i>
              </a>
            </div>
          </div>
          
          <div className={styles.footerSection}>
            <h4 className={styles.footerSubtitle}>Quick Links</h4>
            <ul className={styles.footerLinks}>
              <li>
                <a href="#hacker-types"
                   onMouseEnter={handleLinkHover} 
                   onMouseLeave={handleLinkHoverOut}>
                  Hacker Types
                </a>
              </li>
              <li>
                <a href="#tools"
                   onMouseEnter={handleLinkHover} 
                   onMouseLeave={handleLinkHoverOut}>
                  Security Tools
                </a>
              </li>
              <li>
                <a href="#tips"
                   onMouseEnter={handleLinkHover} 
                   onMouseLeave={handleLinkHoverOut}>
                  Best Practices
                </a>
              </li>
              <li>
                <a href="#resources"
                   onMouseEnter={handleLinkHover} 
                   onMouseLeave={handleLinkHoverOut}>
                  Learning Resources
                </a>
              </li>
            </ul>
          </div>
          
          <div className={styles.footerSection}>
            <h4 className={styles.footerSubtitle}>Newsletter</h4>
            <p className={styles.newsletterText}>Stay updated with the latest cybersecurity trends</p>
            <form className={styles.newsletterForm}>
              <input type="email" placeholder="Your email address" className={styles.newsletterInput} />
              <button type="submit" className={styles.newsletterButton}>Subscribe</button>
            </form>
          </div>
        </div>
        
        <div ref={bottomRef} className={styles.footerBottom}>
          <p>&copy; {currentYear} CyberHub. All rights reserved.</p>
          <div className={styles.legalLinks}>
            <a href="#privacy"
               onMouseEnter={handleLinkHover} 
               onMouseLeave={handleLinkHoverOut}>Privacy Policy</a>
            <a href="#terms"
               onMouseEnter={handleLinkHover} 
               onMouseLeave={handleLinkHoverOut}>Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;