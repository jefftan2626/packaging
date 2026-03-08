<template>
  <section class="py-20 bg-neutral-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div
        ref="header"
        class="text-center mb-16"
      >
        <h2 class="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
          Our Services
        </h2>
        <p class="text-lg text-neutral-600 max-w-2xl mx-auto">
          Comprehensive end-to-end solutions from consultation to after-sales support
        </p>
      </div>

      <div class="relative">
        <div class="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary-200" />

        <div class="space-y-12 lg:space-y-0">
          <div
            v-for="(service, index) in services"
            :key="service.name"
            :ref="el => serviceRefs[index] = el as HTMLElement"
            class="relative lg:grid lg:grid-cols-2 lg:gap-8"
            :class="index % 2 === 0 ? 'lg:mb-12' : 'lg:mb-12'"
          >
            <div
              class="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-12 h-12 bg-primary-600 rounded-full items-center justify-center text-white font-bold z-10"
            >
              {{ index + 1 }}
            </div>

            <div
              :class="index % 2 === 0 ? 'lg:pr-16 lg:text-right' : 'lg:col-start-2 lg:pl-16'"
            >
              <div
                class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
                :class="index % 2 === 0 ? 'lg:ml-auto' : ''"
              >
                <div
                  class="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-6"
                  :class="index % 2 === 0 ? 'lg:ml-auto' : ''"
                >
                  <UIcon
                    :name="service.icon"
                    class="w-7 h-7 text-primary-600"
                  />
                </div>

                <h3 class="text-xl font-semibold text-neutral-900 mb-3">
                  {{ service.name }}
                </h3>

                <p class="text-neutral-600 leading-relaxed">
                  {{ service.description }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const { fadeInUp, staggerFadeInUp } = useAnime()

const header = ref<HTMLElement | null>(null)
const serviceRefs = ref<HTMLElement[]>([])

const services = [
  {
    name: 'Consultation & Design',
    icon: 'i-lucide-lightbulb',
    description: 'Expert consultation to understand your needs and design customized packaging solutions that optimize your production line efficiency.'
  },
  {
    name: 'Manufacturing',
    icon: 'i-lucide-factory',
    description: 'State-of-the-art manufacturing facilities producing high-quality packaging machinery built to international standards.'
  },
  {
    name: 'Installation',
    icon: 'i-lucide-wrench',
    description: 'Professional installation and commissioning by experienced engineers ensuring optimal performance from day one.'
  },
  {
    name: 'Training',
    icon: 'i-lucide-graduation-cap',
    description: 'Comprehensive training programs for your team to operate and maintain equipment efficiently and safely.'
  },
  {
    name: 'After-Sales Support',
    icon: 'i-lucide-headphones',
    description: '24/7 technical support, preventive maintenance, and spare parts availability to maximize uptime and productivity.'
  }
]

onMounted(() => {
  fadeInUp(header.value, 0)
  staggerFadeInUp(serviceRefs.value, 150)
})
</script>
