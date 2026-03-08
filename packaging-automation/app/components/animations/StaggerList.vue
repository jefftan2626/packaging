<template>
  <div ref="containerRef">
    <slot />
  </div>
</template>

<script setup lang="ts">
import * as anime from 'animejs'

interface Props {
  staggerDelay?: number
  threshold?: number
}

const props = withDefaults(defineProps<Props>(), {
  staggerDelay: 100,
  threshold: 0.1
})

const containerRef = ref<HTMLElement | null>(null)
const hasAnimated = ref(false)

onMounted(() => {
  if (containerRef.value) {
    const children = containerRef.value.children

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.value) {
            hasAnimated.value = true

            anime.animate(children, {
              translateY: [30, 0],
              opacity: [0, 1],
              ease: 'out(3)',
              duration: 800,
              stagger: props.staggerDelay
            })

            observer.disconnect()
          }
        })
      },
      { threshold: props.threshold }
    )

    observer.observe(containerRef.value)

    onUnmounted(() => {
      observer.disconnect()
    })
  }
})
</script>
