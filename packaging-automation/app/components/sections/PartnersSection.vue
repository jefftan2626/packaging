<template>
  <section class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div
        ref="header"
        class="text-center mb-16"
      >
        <h2 class="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
          Trusted by Industry Leaders
        </h2>
        <p class="text-lg text-neutral-600 max-w-2xl mx-auto">
          Partnering with global brands to deliver exceptional packaging solutions
        </p>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
        <div
          v-for="(partner, index) in partners"
          :key="partner.name"
          :ref="el => partnerRefs[index] = el as HTMLElement"
          class="group flex items-center justify-center p-6 grayscale hover:grayscale-0 transition-all duration-300"
        >
          <div class="text-center">
            <div class="w-20 h-20 mx-auto bg-neutral-100 rounded-xl flex items-center justify-center mb-3 group-hover:bg-primary-50 transition-colors">
              <UIcon
                :name="partner.icon"
                class="w-10 h-10 text-neutral-400 group-hover:text-primary-600 transition-colors"
              />
            </div>
            <span class="text-sm text-neutral-500 group-hover:text-neutral-700">
              {{ partner.name }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { fadeInUp, staggerFadeInUp } = useAnime()

const header = ref<HTMLElement | null>(null)
const partnerRefs = ref<HTMLElement[]>([])

const partners = [
  { name: 'Top Glove', icon: 'i-lucide-hand' },
  { name: 'Hartalega', icon: 'i-lucide-shield' },
  { name: 'Kossan', icon: 'i-lucide-building-2' },
  { name: 'MedTech', icon: 'i-lucide-heart-pulse' },
  { name: 'PharmaCorp', icon: 'i-lucide-pill' },
  { name: 'FMCG Global', icon: 'i-lucide-shopping-cart' }
]

onMounted(() => {
  fadeInUp(header.value, 0)
  staggerFadeInUp(partnerRefs.value, 50)
})
</script>
