import type * as anime from 'animejs'

type AnimeTargets = string | Element | NodeList | Element[] | null

export function useAnime() {
  const { $anime } = useNuxtApp()

  const fadeInUp = (targets: AnimeTargets, delay: number = 0) => {
    if (!targets) return
    return ($anime as typeof anime).animate(targets as anime.TargetsParam, {
      translateY: [30, 0],
      opacity: [0, 1],
      ease: 'out(3)',
      duration: 800,
      delay
    })
  }

  const fadeIn = (targets: AnimeTargets, delay: number = 0) => {
    if (!targets) return
    return ($anime as typeof anime).animate(targets as anime.TargetsParam, {
      opacity: [0, 1],
      ease: 'out(3)',
      duration: 600,
      delay
    })
  }

  const staggerFadeInUp = (targets: AnimeTargets, staggerDelay: number = 100) => {
    if (!targets) return
    return ($anime as typeof anime).animate(targets as anime.TargetsParam, {
      translateY: [30, 0],
      opacity: [0, 1],
      ease: 'out(3)',
      duration: 800,
      stagger: staggerDelay
    })
  }

  const textReveal = (targets: AnimeTargets) => {
    if (!targets) return
    return ($anime as typeof anime).animate(targets as anime.TargetsParam, {
      translateY: ['100%', '0%'],
      ease: 'out(3)',
      duration: 1000,
      stagger: 50
    })
  }

  return {
    anime: $anime as typeof anime,
    fadeInUp,
    fadeIn,
    staggerFadeInUp,
    textReveal
  }
}
