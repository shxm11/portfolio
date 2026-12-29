import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export const EASE = {
  expo: 'expo.inOut',
  sine: 'sine.inOut',
  back: 'back.out(1.4)',
  elastic: 'elastic.out(1, 0.5)',
  circ: 'circ.inOut',
}

export function useGsap(init) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => init())
    return () => ctx.revert()
  }, [])
}

export function revealText(node, { duration = 1.2, delay = 0, scrollTrigger } = {}) {
  return gsap.fromTo(
    node,
    { clipPath: 'inset(0 100% 0 0)' },
    {
      clipPath: 'inset(0)',
      duration,
      ease: EASE.expo,
      delay,
      ...(scrollTrigger ? { scrollTrigger } : {}),
    }
  )
}

export function reveal3D(nodes, { duration = 0.9, stagger = 0.2, delay = 0 } = {}) {
  return gsap.fromTo(
    nodes,
    { rotationX: 45, opacity: 0, y: 20 },
    {
      rotationX: 0,
      opacity: 1,
      y: 0,
      duration,
      ease: EASE.sine,
      stagger,
      delay,
    }
  )
}

export function revealStagger(nodes, { duration = 0.7, stagger = 0.1, delay = 0, from = { opacity: 0, y: 20 }, scrollTrigger } = {}) {
  return gsap.fromTo(
    nodes,
    from,
    {
      opacity: 1,
      y: 0,
      duration,
      ease: EASE.sine,
      stagger,
      delay,
      ...(scrollTrigger ? { scrollTrigger } : {}),
    }
  )
}

export function floatNode(node, { duration = 4, delay = 0, y = -12 } = {}) {
  return gsap.to(node, {
    y,
    repeat: -1,
    yoyo: true,
    duration,
    ease: EASE.sine,
    delay,
  })
}
