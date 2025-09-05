import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const useGsapContext = (func) => {
  const ctx = useRef()
  const container = useRef()

  useEffect(() => {
    ctx.current = gsap.context(func, container)
    return () => ctx.current.revert()
  }, [func])

  return container
}

export default useGsapContext