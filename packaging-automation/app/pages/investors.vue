<template>
  <div>
    <section class="relative py-20 bg-gradient-to-br from-primary-900 to-primary-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimationsFadeIn>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center mb-6">
            Investor Relations
          </h1>
          <p class="text-xl text-white/80 text-center max-w-3xl mx-auto">
            Financial information and corporate governance for our stakeholders
          </p>
        </AnimationsFadeIn>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimationsFadeIn>
          <h2 class="text-3xl font-bold text-neutral-900 text-center mb-12">
            Financial Highlights
          </h2>
        </AnimationsFadeIn>

        <AnimationsStaggerList class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div
            v-for="metric in metrics"
            :key="metric.label"
            class="bg-neutral-50 rounded-2xl p-8 text-center"
          >
            <div class="text-4xl font-bold text-primary-600 mb-2">
              <span :ref="el => metricRefs[metric.label] = el as HTMLElement">{{ metric.value }}</span>
              <span v-if="metric.suffix">{{ metric.suffix }}</span>
            </div>
            <div class="text-neutral-600">
              {{ metric.label }}
            </div>
          </div>
        </AnimationsStaggerList>
      </div>
    </section>

    <section class="py-20 bg-neutral-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimationsFadeIn>
          <h2 class="text-3xl font-bold text-neutral-900 text-center mb-12">
            Annual Reports
          </h2>
        </AnimationsFadeIn>

        <AnimationsStaggerList class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="report in reports"
            :key="report.year"
            class="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div class="flex items-center justify-between">
              <div>
                <h3 class="text-xl font-semibold text-neutral-900">
                  {{ report.title }}
                </h3>
                <p class="text-neutral-500 text-sm mt-1">
                  Published: {{ report.date }}
                </p>
              </div>
              <UButton
                :to="report.url"
                color="primary"
                variant="outline"
                icon="i-lucide-download"
                external
              >
                PDF
              </UButton>
            </div>
          </div>
        </AnimationsStaggerList>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimationsFadeIn>
          <h2 class="text-3xl font-bold text-neutral-900 text-center mb-12">
            Corporate Governance
          </h2>
        </AnimationsFadeIn>

        <AnimationsStaggerList class="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div class="bg-neutral-50 rounded-xl p-6">
            <h3 class="text-xl font-semibold text-neutral-900 mb-4">
              Board of Directors
            </h3>
            <ul class="space-y-3">
              <li
                v-for="director in directors"
                :key="director.name"
                class="flex items-center justify-between"
              >
                <span class="text-neutral-700">{{ director.name }}</span>
                <span class="text-neutral-500 text-sm">{{ director.position }}</span>
              </li>
            </ul>
          </div>

          <div class="bg-neutral-50 rounded-xl p-6">
            <h3 class="text-xl font-semibold text-neutral-900 mb-4">
              Committees
            </h3>
            <ul class="space-y-2">
              <li
                v-for="committee in committees"
                :key="committee"
                class="flex items-center text-neutral-700"
              >
                <UIcon
                  name="i-lucide-check"
                  class="w-4 h-4 text-primary-600 mr-2"
                />
                {{ committee }}
              </li>
            </ul>
          </div>
        </AnimationsStaggerList>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Investor Relations',
  description: 'Financial reports, corporate governance information, and investor resources.'
})

const { counterAnimation } = useScrollAnimation()
const metricRefs = ref<Record<string, HTMLElement | null>>({})

const metrics = [
  { label: 'Annual Revenue', value: 'RM 250', suffix: 'M', target: 250 },
  { label: 'Years in Business', value: '28', suffix: '+', target: 28 },
  { label: 'Projects Completed', value: '500', suffix: '+', target: 500 },
  { label: 'Countries Served', value: '25', suffix: '+', target: 25 }
]

const reports = [
  { year: 2024, title: 'Annual Report 2024', date: 'March 2025', url: '#' },
  { year: 2023, title: 'Annual Report 2023', date: 'March 2024', url: '#' },
  { year: 2022, title: 'Annual Report 2022', date: 'March 2023', url: '#' },
  { year: 2021, title: 'Annual Report 2021', date: 'March 2022', url: '#' },
  { year: 2020, title: 'Annual Report 2020', date: 'March 2021', url: '#' },
  { year: 2019, title: 'Annual Report 2019', date: 'March 2020', url: '#' }
]

const directors = [
  { name: 'Tan Sri Ahmad Ibrahim', position: 'Chairman' },
  { name: 'Dato\' Lee Wei Ming', position: 'CEO & Managing Director' },
  { name: 'Ms. Sarah Chen', position: 'Independent Director' },
  { name: 'Mr. John Smith', position: 'Non-Executive Director' }
]

const committees = [
  'Audit Committee',
  'Nomination Committee',
  'Remuneration Committee',
  'Risk Management Committee'
]

onMounted(() => {
  metrics.forEach((metric) => {
    const el = metricRefs.value[metric.label]
    if (el) {
      counterAnimation(el, metric.target, 2000)
    }
  })
})
</script>
