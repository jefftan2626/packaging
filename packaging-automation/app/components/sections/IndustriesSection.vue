<template>
  <section class="py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div
        ref="header"
        class="text-center mb-16"
      >
        <h2 class="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
          Industries We Serve
        </h2>
        <p class="text-lg text-neutral-600 max-w-2xl mx-auto">
          Specialized packaging automation solutions tailored to your industry's unique requirements
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div
          v-for="(industry, index) in industries"
          :key="industry.name"
          :ref="el => cardRefs[index] = el as HTMLElement"
          class="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-neutral-100 hover:border-primary-200 hover:-translate-y-2"
        >
          <div class="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-200 transition-colors">
            <UIcon
              :name="industry.icon"
              class="w-8 h-8 text-primary-600"
            />
          </div>

          <h3 class="text-xl font-semibold text-neutral-900 mb-3">
            {{ industry.name }}
          </h3>

          <p class="text-neutral-600 text-sm leading-relaxed">
            {{ industry.description }}
          </p>

          <ul class="mt-4 space-y-2">
            <li
              v-for="feature in industry.features"
              :key="feature"
              class="flex items-center text-sm text-neutral-500"
            >
              <UIcon
                name="i-lucide-check"
                class="w-4 h-4 text-primary-500 mr-2"
              />
              {{ feature }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { fadeInUp, staggerFadeInUp } = useAnime()

const header = ref<HTMLElement | null>(null)
const cardRefs = ref<HTMLElement[]>([])

const industries = [
  {
    name: 'Medical Devices',
    icon: 'i-lucide-stethoscope',
    description: 'Precision packaging solutions for medical equipment with strict compliance requirements.',
    features: ['Clean room compatible', 'ISO 13485 compliant', 'Traceability systems']
  },
  {
    name: 'Pharmaceuticals',
    icon: 'i-lucide-pill',
    description: 'Compliant packaging for pharmaceutical products ensuring product integrity.',
    features: ['GMP certified', 'Serialization ready', 'Tamper evident']
  },
  {
    name: 'Gloves',
    icon: 'i-lucide-hand',
    description: 'High-speed automated packaging for glove manufacturing lines.',
    features: ['High throughput', 'Multi-size handling', 'Quality inspection']
  },
  {
    name: 'FMCG',
    icon: 'i-lucide-shopping-basket',
    description: 'Fast-moving consumer goods packaging with maximum efficiency.',
    features: ['Rapid changeover', 'Flexible formats', 'High speed lines']
  }
]

onMounted(() => {
  fadeInUp(header.value, 0)
  staggerFadeInUp(cardRefs.value, 100)
})
</script>
