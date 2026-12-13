import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

gsap.registerPlugin(ScrollTrigger, useGSAP)
export function useStory() {
  useGSAP(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const smooth = new Lenis({
        lerp: 0.115,
        autoRaf: true,
        allowNestedScroll: true,
      })
      smooth.on('scroll', ScrollTrigger.update)
      const refresh = () => ScrollTrigger.refresh()
      const observer = new ResizeObserver(refresh)
      observer.observe(document.body)
      gsap.from('.copy > *', {
        opacity: 0,
        y: 24,
        stagger: 0.09,
        duration: 0.65,
        ease: 'power3.out',
      })
      gsap.from('.essay > *', {
        y: 22,
        opacity: 0,
        duration: 0.74,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.essay', start: 'top 93%', once: true },
      })
      gsap.utils
        .toArray<HTMLElement>(
          '.detail h2,.timeline article,.focus-grid article,.intro,.metrics > div',
        )
        .forEach((el) => {
          gsap.from(el, {
            y: 12,
            opacity: 0,
            duration: 0.62,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 97%', once: true },
          })
        })
      gsap.fromTo(
        '.timeline-progress',
        { '--progress': '0%' },
        {
          '--progress': '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline',
            start: 'top 65%',
            end: 'bottom 55%',
            scrub: true,
          },
        },
      )
      return () => {
        observer.disconnect()
        smooth.destroy()
      }
    })
    return () => media.revert()
  }, [])
}
