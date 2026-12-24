import { useRef } from 'react'
import gsap from 'gsap'
import { useGsap } from '../../hooks/useGsap'
import webImg from '../../assets/web1-770H2sSx.png'

export default function SpiderWebBackground() {
  const leftRef = useRef(null)
  const rightRef = useRef(null)
  const leftWebRef = useRef(null)
  const rightWebRef = useRef(null)
  const triggerRef = useRef(null)

  useGsap(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return
    }

    const spinLeft = gsap.to(leftWebRef.current, {
      rotation: 360,
      duration: 80,
      ease: 'none',
      repeat: -1,
      paused: true,
    })

    const spinRight = gsap.to(rightWebRef.current, {
      rotation: -360,
      duration: 100,
      ease: 'none',
      repeat: -1,
      paused: true,
    })

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerRef.current,
        start: 'top 85%',
        toggleActions: 'play none none none',
      },
      onComplete: () => {
        spinLeft.play()
        spinRight.play()
      },
    })

    tl.fromTo(
      [leftRef.current, rightRef.current],
      { y: -140, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.4,
        ease: 'elastic.out(0.8, 0.5)',
        stagger: 0.15,
      }
    )
  })

  return (
    <div
      ref={triggerRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none"
    >
      <div
        ref={leftRef}
        className="absolute top-0 left-[6%] md:left-[9%] flex flex-col items-center origin-top"
      >
        <div className="w-px h-20 md:h-28 shrink-0 bg-gradient-to-b from-transparent to-ink/25" />
        <div
          ref={leftWebRef}
          className="w-40 h-40 md:w-64 md:h-64 -mt-0.5 origin-center mix-blend-multiply opacity-[0.14]"
        >
          <img src={webImg} alt="" draggable={false} className="w-full h-full object-contain" />
        </div>
      </div>

      <div
        ref={rightRef}
        className="absolute top-0 right-[6%] md:right-[9%] flex flex-col items-center origin-top"
      >
        <div className="w-px h-20 md:h-28 shrink-0 bg-gradient-to-b from-transparent to-ink/25" />
        <div
          ref={rightWebRef}
          className="w-36 h-36 md:w-56 md:h-56 -mt-0.5 origin-center mix-blend-multiply opacity-[0.16]"
        >
          <img src={webImg} alt="" draggable={false} className="w-full h-full object-contain" />
        </div>
      </div>
    </div>
  )
}
