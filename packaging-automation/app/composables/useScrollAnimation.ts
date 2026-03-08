import * as anime from 'animejs'

export function useScrollAnimation() {
  const createObserver = (
    callback: () => void,
    threshold: number = 0.1
  ): IntersectionObserver => {
    return new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            callback()
          }
        })
      },
      { threshold }
    )
  }

  const fadeInUpOnScroll = (
    element: HTMLElement | null,
    delay: number = 0,
    threshold: number = 0.1
  ) => {
    if (!element) return

    const observer = createObserver(() => {
      anime.animate(element, {
        translateY: [30, 0],
        opacity: [0, 1],
        ease: 'out(3)',
        duration: 800,
        delay
      })
    }, threshold)

    observer.observe(element)

    return () => observer.disconnect()
  }

  const staggerOnScroll = (
    elements: HTMLElement[] | NodeListOf<HTMLElement>,
    staggerDelay: number = 100,
    threshold: number = 0.1
  ) => {
    if (!elements.length) return

    const firstElement = elements[0]
    if (!firstElement) return

    const observer = createObserver(() => {
      anime.animate(elements, {
        translateY: [30, 0],
        opacity: [0, 1],
        ease: 'out(3)',
        duration: 800,
        stagger: staggerDelay
      })
    }, threshold)

    observer.observe(firstElement)

    return () => observer.disconnect()
  }

  const counterAnimation = (
    element: HTMLElement | null,
    endValue: number,
    duration: number = 2000,
    threshold: number = 0.1
  ) => {
    if (!element) return

    const observer = createObserver(() => {
      const obj = { value: 0 }
      anime.animate(obj, {
        value: endValue,
        round: 1,
        ease: 'out(3)',
        duration,
        update: () => {
          element.textContent = obj.value.toLocaleString()
        }
      })
    }, threshold)

    observer.observe(element)

    return () => observer.disconnect()
  }

  const parallaxEffect = (
    element: HTMLElement | null,
    speed: number = 0.5
  ) => {
    if (!element) return

    const handleScroll = () => {
      const scrolled = window.pageYOffset
      const rate = scrolled * speed
      element.style.transform = `translateY(${rate}px)`
    }

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => window.removeEventListener('scroll', handleScroll)
  }

  return {
    fadeInUpOnScroll,
    staggerOnScroll,
    counterAnimation,
    parallaxEffect
  }
}
