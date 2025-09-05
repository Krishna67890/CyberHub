import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import styles from './AnimatedBackground.module.css'

const AnimatedBackground = () => {
  const backgroundRef = useRef(null)
  const elementsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Clear any existing elements
      elementsRef.current = []
      
      // Create grid of connection points
      createConnectionGrid()
      
      // Create floating elements with more controlled animation
      createFloatingElements()
      
      // Create binary rain with GSAP instead of CSS
      createBinaryRain()
      
      // Create pulse effect
      createPulseEffects()
      
      // Create scanning line effect
      createScanLine()

    }, backgroundRef)

    return () => {
      // Proper cleanup
      ctx.revert()
      if (backgroundRef.current) {
        backgroundRef.current.innerHTML = ''
      }
    }
  }, [])

  const createConnectionGrid = () => {
    const gridSize = 5
    const points = []
    
    // Create grid points
    for (let x = 0; x < gridSize; x++) {
      for (let y = 0; y < gridSize; y++) {
        const point = document.createElement('div')
        point.className = styles.gridPoint
        point.style.left = `${(x / (gridSize - 1)) * 100}%`
        point.style.top = `${(y / (gridSize - 1)) * 100}%`
        backgroundRef.current.appendChild(point)
        points.push(point)
        
        // Store for animation
        elementsRef.current.push(point)
      }
    }
    
    // Animate connections between points
    gsap.to({}, {
      duration: 10,
      repeat: -1,
      onRepeat: function() {
        // Randomly connect some points
        for (let i = 0; i < points.length; i++) {
          for (let j = i + 1; j < points.length; j++) {
            if (Math.random() > 0.7) {
              drawConnection(points[i], points[j])
            }
          }
        }
      }
    })
  }

  const drawConnection = (pointA, pointB) => {
    const line = document.createElement('div')
    line.className = styles.connectionLine
    
    const rectA = pointA.getBoundingClientRect()
    const rectB = pointB.getBoundingClientRect()
    
    const length = Math.sqrt(
      Math.pow(rectB.left - rectA.left, 2) + 
      Math.pow(rectB.top - rectA.top, 2)
    )
    
    const angle = Math.atan2(
      rectB.top - rectA.top, 
      rectB.left - rectA.left
    ) * 180 / Math.PI
    
    line.style.width = `${length}px`
    line.style.left = `${rectA.left + rectA.width/2}px`
    line.style.top = `${rectA.top + rectA.height/2}px`
    line.style.transform = `rotate(${angle}deg)`
    line.style.opacity = '0'
    
    backgroundRef.current.appendChild(line)
    
    // Animate the line
    gsap.timeline()
      .to(line, {
        opacity: 0.3,
        duration: 0.5,
        ease: "power1.out"
      })
      .to(line, {
        opacity: 0,
        duration: 1,
        ease: "power1.in",
        onComplete: () => {
          if (line.parentNode) {
            line.parentNode.removeChild(line)
          }
        }
      })
  }

  const createFloatingElements = () => {
    for (let i = 0; i < 12; i++) {
      const element = document.createElement('div')
      
      // Choose from different shapes
      const shapeType = i % 4
      switch(shapeType) {
        case 0:
          element.className = styles.floatingCircle
          break
        case 1:
          element.className = styles.floatingSquare
          break
        case 2:
          element.className = styles.floatingTriangle
          break
        case 3:
          element.className = styles.floatingHexagon
          break
      }
      
      // Random properties with more controlled distribution
      const size = gsap.utils.random(8, 20, 2)
      const posX = gsap.utils.random(10, 90, 5)
      const posY = gsap.utils.random(10, 90, 5)
      const duration = gsap.utils.random(15, 25, 1)
      const delay = gsap.utils.random(0, 8, 0.5)
      
      // Set initial position with staggered values
      gsap.set(element, {
        x: `${posX}vw`,
        y: `${posY}vh`,
        width: size,
        height: size,
        opacity: gsap.utils.random(0.1, 0.4, 0.05),
        rotation: gsap.utils.random(0, 360),
        scale: gsap.utils.random(0.8, 1.2, 0.1)
      })
      
      // Choose color based on type
      const hue = shapeType === 0 ? 160 : shapeType === 1 ? 190 : shapeType === 2 ? 270 : 60
      element.style.background = `hsla(${hue}, 70%, 60%, ${gsap.utils.random(0.2, 0.5)})`
      
      backgroundRef.current.appendChild(element)
      elementsRef.current.push(element)
      
      // Create more complex animation with multiple properties
      const timeline = gsap.timeline({ repeat: -1, delay: delay })
      
      timeline.to(element, {
        x: `+=${gsap.utils.random(-15, 15, 1)}`,
        y: `+=${gsap.utils.random(-15, 15, 1)}`,
        rotation: `+=${gsap.utils.random(-180, 180, 10)}`,
        scale: gsap.utils.random(0.7, 1.3, 0.1),
        duration: duration / 2,
        ease: "sine.inOut"
      })
      
      timeline.to(element, {
        x: `+=${gsap.utils.random(-15, 15, 1)}`,
        y: `+=${gsap.utils.random(-15, 15, 1)}`,
        rotation: `+=${gsap.utils.random(-180, 180, 10)}`,
        scale: gsap.utils.random(0.7, 1.3, 0.1),
        duration: duration / 2,
        ease: "sine.inOut"
      }, `>+=${gsap.utils.random(1, 3)}`)
    }
  }

  const createBinaryRain = () => {
    const characters = '01010101010101010101'
    const container = backgroundRef.current
    
    for (let i = 0; i < 25; i++) {
      const column = document.createElement('div')
      column.className = styles.binaryColumn
      column.style.left = `${gsap.utils.random(0, 100, 0.1)}%`
      
      // Create multiple characters in each column
      for (let j = 0; j < 15; j++) {
        const char = document.createElement('div')
        char.className = styles.binaryChar
        char.textContent = characters.charAt(Math.floor(Math.random() * characters.length))
        char.style.top = `${-j * 30}px`
        char.style.animationDelay = `${j * 0.1 + Math.random() * 0.5}s`
        column.appendChild(char)
      }
      
      container.appendChild(column)
      elementsRef.current.push(column)
      
      // Animate the entire column with GSAP for better control
      gsap.to(column, {
        y: '120vh',
        duration: gsap.utils.random(8, 15, 0.5),
        ease: 'none',
        repeat: -1,
        delay: gsap.utils.random(0, 5, 0.1),
        modifiers: {
          y: gsap.utils.unitize(gsap.utils.wrap(0, 100))
        }
      })
    }
  }

  const createPulseEffects = () => {
    // Create occasional pulse effects
    setInterval(() => {
      if (Math.random() > 0.7) {
        const pulse = document.createElement('div')
        pulse.className = styles.pulseEffect
        pulse.style.left = `${gsap.utils.random(10, 90)}%`
        pulse.style.top = `${gsap.utils.random(10, 90)}%`
        
        backgroundRef.current.appendChild(pulse)
        
        gsap.timeline()
          .to(pulse, {
            scale: 20,
            opacity: 0,
            duration: 1.5,
            ease: "power2.out",
            onComplete: () => {
              if (pulse.parentNode) {
                pulse.parentNode.removeChild(pulse)
              }
            }
          })
      }
    }, 3000)
  }

  const createScanLine = () => {
    const scanLine = document.createElement('div')
    scanLine.className = styles.scanLine
    backgroundRef.current.appendChild(scanLine)
    elementsRef.current.push(scanLine)
    
    // Animate scan line
    gsap.to(scanLine, {
      y: '100vh',
      duration: 4,
      ease: 'none',
      repeat: -1,
      yoyo: true
    })
  }

  return <div ref={backgroundRef} className={styles.animatedBackground}></div>
}

export default AnimatedBackground