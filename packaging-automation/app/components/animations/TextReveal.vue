<template>
  <span
    ref="textRef"
    class="inline-block overflow-hidden"
  >
    <span
      v-for="(char, index) in characters"
      :key="index"
      class="inline-block"
      :style="{ opacity: 0, transform: 'translateY(100%)' }"
    >
      {{ char === ' ' ? '\u00A0' : char }}
    </span>
  </span>
</template>

<script setup lang="ts">
import * as anime from 'animejs'

interface Props {
  text: string
  delay?: number
  staggerDelay?: number
  duration?: number
}

const props = withDefaults(defineProps<Props>(), {
  delay: 0,
  staggerDelay: 50,
  duration: 800
})

const textRef = ref<HTMLElement | null>(null)
const characters = computed(() => props.text.split(''))

onMounted(() => {
  if (textRef.value) {
    const chars = textRef.value.querySelectorAll('span')

    anime.animate(chars, {
      translateY: ['100%', '0%'],
      opacity: [0, 1],
      ease: 'out(3)',
      duration: props.duration,
      delay: anime.stagger(props.staggerDelay, { start: props.delay })
    })
  }
})
</script>
