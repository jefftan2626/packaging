<template>
  <section class="py-20 bg-white overflow-hidden">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div
        ref="header"
        class="text-center mb-16"
      >
        <h2 class="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
          What Our Clients Say
        </h2>
        <p class="text-lg text-neutral-600 max-w-2xl mx-auto">
          Trusted by industry leaders across the globe
        </p>
      </div>

      <div class="relative">
        <div class="overflow-hidden">
          <div
            ref="carousel"
            class="flex transition-transform duration-500 ease-out"
            :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
          >
            <div
              v-for="testimonial in testimonials"
              :key="testimonial.id"
              class="w-full flex-shrink-0 px-4"
            >
              <div class="max-w-3xl mx-auto bg-white rounded-2xl p-8 md:p-12 shadow-lg border border-neutral-100">
                <div class="flex items-center justify-center mb-6">
                  <UIcon
                    v-for="star in 5"
                    :key="star"
                    name="i-lucide-star"
                    class="w-5 h-5"
                    :class="star <= (testimonial.rating || 5) ? 'text-yellow-400 fill-yellow-400' : 'text-neutral-300'"
                  />
                </div>

                <blockquote class="text-xl md:text-2xl text-neutral-700 text-center leading-relaxed mb-8">
                  "{{ testimonial.quote }}"
                </blockquote>

                <div class="flex items-center justify-center">
                  <div
                    v-if="testimonial.avatar_url"
                    class="w-12 h-12 rounded-full bg-primary-100 mr-4 overflow-hidden"
                  >
                    <img
                      :src="testimonial.avatar_url"
                      :alt="testimonial.author_name"
                      class="w-full h-full object-cover"
                    >
                  </div>
                  <div
                    v-else
                    class="w-12 h-12 rounded-full bg-primary-100 mr-4 flex items-center justify-center"
                  >
                    <UIcon
                      name="i-lucide-user"
                      class="w-6 h-6 text-primary-600"
                    />
                  </div>

                  <div>
                    <div class="font-semibold text-neutral-900">
                      {{ testimonial.author_name }}
                    </div>
                    <div class="text-sm text-neutral-500">
                      {{ testimonial.author_title }}
                      <span v-if="testimonial.company_name">, {{ testimonial.company_name }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="flex justify-center items-center mt-8 gap-4">
          <button
            class="p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors"
            @click="prev"
          >
            <UIcon
              name="i-lucide-chevron-left"
              class="w-5 h-5 text-neutral-600"
            />
          </button>

          <div class="flex gap-2">
            <button
              v-for="(_, index) in testimonials"
              :key="index"
              class="w-2 h-2 rounded-full transition-all"
              :class="currentIndex === index ? 'bg-primary-600 w-4' : 'bg-neutral-300'"
              @click="goTo(index)"
            />
          </div>

          <button
            class="p-2 rounded-full bg-neutral-100 hover:bg-neutral-200 transition-colors"
            @click="next"
          >
            <UIcon
              name="i-lucide-chevron-right"
              class="w-5 h-5 text-neutral-600"
            />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Testimonial {
  id: string
  author_name: string
  author_title?: string
  company_name?: string
  quote: string
  rating?: number
  avatar_url?: string
  featured: boolean
  display_order: number
  is_active: boolean
  created_at: string
}

const { fadeInUp } = useAnime()

const header = ref<HTMLElement | null>(null)
const carousel = ref<HTMLElement | null>(null)
const currentIndex = ref(0)
const testimonials = ref<Testimonial[]>([])
let autoRotateInterval: ReturnType<typeof setInterval> | null = null

const fetchTestimonials = async () => {
  try {
    const response = await $fetch('/api/testimonials')
    if (response.success && response.data) {
      testimonials.value = response.data
    }
  } catch (error) {
    console.error('Failed to fetch testimonials:', error)
    testimonials.value = [
      {
        id: '1',
        author_name: 'John Smith',
        author_title: 'Operations Director',
        company_name: 'MedTech Solutions',
        quote: 'The packaging solution transformed our production line. We saw a 40% increase in efficiency within the first month.',
        rating: 5,
        featured: true,
        display_order: 0,
        is_active: true,
        created_at: new Date().toISOString()
      },
      {
        id: '2',
        author_name: 'Sarah Chen',
        author_title: 'Plant Manager',
        company_name: 'PharmaCorp',
        quote: 'Outstanding quality and reliability. The after-sales support team is always responsive and helpful.',
        rating: 5,
        featured: true,
        display_order: 1,
        is_active: true,
        created_at: new Date().toISOString()
      },
      {
        id: '3',
        author_name: 'Ahmad Razak',
        author_title: 'CEO',
        company_name: 'Glove Industries Sdn Bhd',
        quote: 'Best investment we made for our manufacturing facility. The ROI was achieved within 8 months.',
        rating: 5,
        featured: true,
        display_order: 2,
        is_active: true,
        created_at: new Date().toISOString()
      }
    ]
  }
}

const next = () => {
  currentIndex.value = (currentIndex.value + 1) % testimonials.value.length
  resetAutoRotate()
}

const prev = () => {
  currentIndex.value = currentIndex.value === 0 ? testimonials.value.length - 1 : currentIndex.value - 1
  resetAutoRotate()
}

const goTo = (index: number) => {
  currentIndex.value = index
  resetAutoRotate()
}

const startAutoRotate = () => {
  autoRotateInterval = setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % testimonials.value.length
  }, 5000)
}

const resetAutoRotate = () => {
  if (autoRotateInterval) {
    clearInterval(autoRotateInterval)
  }
  startAutoRotate()
}

onMounted(() => {
  fetchTestimonials()
  fadeInUp(header.value, 0)
  startAutoRotate()
})

onUnmounted(() => {
  if (autoRotateInterval) {
    clearInterval(autoRotateInterval)
  }
})
</script>
