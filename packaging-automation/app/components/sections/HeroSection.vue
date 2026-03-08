<template>
  <section class="relative min-h-screen flex items-center justify-center overflow-hidden">
    <div class="absolute inset-0 bg-gradient-to-br from-primary-900 via-primary-800 to-primary-700" />
    <div class="absolute inset-0 bg-[url('/images/hero-bg.jpg')] bg-cover bg-center opacity-20" />

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <div class="mb-6">
        <span
          ref="brandName"
          class="inline-block text-lg md:text-xl text-primary-300 font-medium tracking-wider uppercase"
        >
          Packaging Automation
        </span>
      </div>

      <h1
        ref="title"
        class="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
      >
        End-of-Line<br>
        <span class="text-primary-300">Packaging Solutions</span>
      </h1>

      <p
        ref="tagline"
        class="text-xl md:text-2xl text-white/90 mb-4 font-light"
      >
        Precision. Efficiency. Reliability.
      </p>

      <p
        ref="subtitle"
        class="text-lg md:text-xl text-white/70 mb-10 max-w-3xl mx-auto"
      >
        Leading provider of end-of-line packaging automation solutions for medical devices,
        pharmaceuticals, gloves, and FMCG industries.
      </p>

      <div
        ref="ctaButtons"
        class="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <UButton
          to="/contact"
          size="xl"
          color="neutral"
          variant="solid"
          icon="i-lucide-arrow-right"
          trailing
        >
          Get a Quote
        </UButton>
        <UButton
          to="/about"
          size="xl"
          color="neutral"
          variant="outline"
          class="border-white text-white hover:bg-white hover:text-primary-800"
        >
          Learn More
        </UButton>
      </div>

      <div class="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <UIcon
          name="i-lucide-chevron-down"
          class="w-8 h-8 text-white/60"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { fadeInUp } = useAnime()

const brandName = ref<HTMLElement | null>(null)
const title = ref<HTMLElement | null>(null)
const tagline = ref<HTMLElement | null>(null)
const subtitle = ref<HTMLElement | null>(null)
const ctaButtons = ref<HTMLElement | null>(null)

onMounted(() => {
  fadeInUp(brandName.value, 0)
  fadeInUp(title.value, 150)
  fadeInUp(tagline.value, 300)
  fadeInUp(subtitle.value, 450)
  fadeInUp(ctaButtons.value, 600)
})
</script>
