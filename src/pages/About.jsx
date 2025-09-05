import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate title
      gsap.fromTo(titleRef.current, 
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "elastic.out(1, 0.8)",
          scrollTrigger: {
            trigger: titleRef.current,
            start: "top 80%",
            toggleActions: "play none none none"
          }
        }
      );

      // Animate content
      gsap.fromTo(contentRef.current, 
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          delay: 0.3,
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 80%",
            toggleActions: "play none none none"
          }
        }
      );

      // Animate image
      gsap.fromTo(imageRef.current, 
        { opacity: 0, scale: 0.8, rotation: -5 },
        {
          opacity: 1,
          scale: 1,
          rotation: 0,
          duration: 1,
          delay: 0.6,
          scrollTrigger: {
            trigger: imageRef.current,
            start: "top 80%",
            toggleActions: "play none none none"
          }
        }
      );

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Security-focused contact handler
  const handleContact = () => {
    // In a real application, this would use encrypted communication
    console.log('Secure contact initiated');
    // Implement secure contact form or process here
    alert('Secure contact form would open here. All communications are encrypted.');
  };

  return (
    <section ref={sectionRef} className="about">
      <div className="container">
        <h1 ref={titleRef} className="page-title">About Me</h1>
        
        <div className="content-grid">
          <div ref={contentRef} className="text-content">
            <p className="intro">
              Hi, I'm <strong>Yogesh Choudhary</strong>, a cybersecurity enthusiast and frontend developer passionate about educating others on digital security and the different types of hackers.
            </p>
            
            <h2>My Background</h2>
            <p>
              With several years of experience in web development and a deep interest in cybersecurity, I created this platform to help people understand the diverse world of hacking - beyond the Hollywood stereotypes.
            </p>
            
            <h2>My Mission</h2>
            <p>
              I believe that understanding cybersecurity is essential for everyone in our digital age. My goal is to make this knowledge accessible and engaging through interactive experiences and clear explanations.
            </p>
            
            <h2>Skills & Expertise</h2>
            <ul>
              <li>Frontend Development (React, GSAP, CSS)</li>
              <li>Cybersecurity Fundamentals</li>
              <li>Secure Coding Practices</li>
              <li>Educational Content Creation</li>
              <li>User Experience Design</li>
            </ul>
            
            <div className="security-note">
              <h3>Security First Approach</h3>
              <p>This application follows OWASP security guidelines and implements best practices for web security.</p>
            </div>
            
            <div className="developer-info">
              <h3>Development Credits</h3>
              <p>This application was developed by <strong>Krishna Patil Rajput</strong>, an experienced React developer with a focus on secure coding practices.</p>
            </div>
            
            <div className="contact">
              <h2>Get in Touch</h2>
              <p>If you'd like to discuss cybersecurity, web development, or potential collaborations, feel free to reach out through our secure contact channel!</p>
              <button className="contact-btn" onClick={handleContact}>Secure Contact</button>
            </div>
          </div>
          
          <div ref={imageRef} className="image-content">
            <div className="image-placeholder">
              <span className="emoji">👨‍💻</span>
              <div className="security-badge">
                <span className="lock-icon">🔒</span>
                <span>Secure Connection</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;