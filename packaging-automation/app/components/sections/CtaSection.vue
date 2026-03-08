<template>
  <section class="relative py-24 overflow-hidden">
    <div class="absolute inset-0 bg-gradient-to-r from-primary-800 to-primary-600" />
    <div class="absolute inset-0 bg-[url('/images/cta-bg.jpg')] bg-cover bg-center opacity-20" />

    <div class="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2
        ref="title"
        class="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6"
      >
        Ready to Transform Your Packaging Operations?
      </h2>

      <p
        ref="subtitle"
        class="text-xl text-white/80 mb-10 max-w-2xl mx-auto"
      >
        Let's discuss how our automation solutions can increase your efficiency
        and reduce operational costs.
      </p>

      <div
        ref="buttons"
        class="flex flex-col sm:flex-row gap-4 justify-center"
      >
        <UButton
          to="/contact"
          size="xl"
          color="neutral"
          variant="solid"
          icon="i-lucide-phone"
        >
          Contact Us Today
        </UButton>
        <UButton
          to="/gallery"
          size="xl"
          color="neutral"
          variant="outline"
          class="border-white text-white hover:bg-white hover:text-primary-800"
          icon="i-lucide-image"
        >
          View Our Work
        </UButton>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { fadeInUp } = useAnime()

const title = ref<HTMLElement | null>(null)
const subtitle = ref<HTMLElement | null>(null)
const buttons = ref<HTMLElement | null>(null)

onMounted(() => {
  fadeInUp(title.value, 0)
  fadeInUp(subtitle.value, 150)
  fadeInUp(buttons.value, 300)
})
</script>
