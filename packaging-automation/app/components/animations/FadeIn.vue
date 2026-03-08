<template>
  <div
    ref="elementRef"
    :class="directionClass"
  >
    <slot />
  </div>
</template>

<script setup lang="ts">
interface Props {
  direction?: 'up' | 'down' | 'left' | 'right'
  delay?: number
  duration?: number
  threshold?: number
}

const props = withDefaults(defineProps<Props>(), {
  direction: 'up',
  delay: 0,
  duration: 800,
  threshold: 0.1
})

const { fadeInUp, fadeIn } = useAnime()
const elementRef = ref<HTMLElement | null>(null)
const hasAnimated = ref(false)

const directionClass = computed(() => {
  return {
    'opacity-0': !hasAnimated.value
  }
})

onMounted(() => {
  if (elementRef.value) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.value) {
            hasAnimated.value = true

            switch (props.direction) {
              case 'up':
                fadeInUp(elementRef.value, props.delay)
                break
              default:
                fadeIn(elementRef.value, props.delay)
            }

            observer.disconnect()
          }
        })
      },
      { threshold: props.threshold }
    )

    observer.observe(elementRef.value)

    onUnmounted(() => {
      observer.disconnect()
    })
  }
})
</script>
