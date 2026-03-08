<template>
  <div>
    <section class="relative py-20 bg-gradient-to-br from-primary-900 to-primary-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimationsFadeIn>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center mb-6">
            About Us
          </h1>
          <p class="text-xl text-white/80 text-center max-w-3xl mx-auto">
            Leading the way in end-of-line packaging automation innovation
          </p>
        </AnimationsFadeIn>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimationsFadeIn>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 class="text-3xl font-bold text-neutral-900 mb-6">
                Our Story
              </h2>
              <p class="text-neutral-600 mb-4 leading-relaxed">
                Founded in 1995, we have grown to become a leading provider of end-of-line
                packaging automation solutions in the Asia-Pacific region. Our journey began
                with a simple mission: to help manufacturers improve their efficiency and
                reduce operational costs through innovative automation technology.
              </p>
              <p class="text-neutral-600 mb-4 leading-relaxed">
                Today, we serve clients across multiple industries including medical devices,
                pharmaceuticals, glove manufacturing, and FMCG sectors. Our commitment to
                quality, innovation, and customer service has earned us the trust of
                industry leaders worldwide.
              </p>
              <p class="text-neutral-600 leading-relaxed">
                With over 28 years of experience and 500+ successful installations,
                we continue to push the boundaries of what's possible in packaging automation.
              </p>
            </div>
            <div class="bg-neutral-100 rounded-2xl h-80 flex items-center justify-center">
              <UIcon
                name="i-lucide-image"
                class="w-16 h-16 text-neutral-400"
              />
            </div>
          </div>
        </AnimationsFadeIn>
      </div>
    </section>

    <section class="py-20 bg-neutral-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimationsFadeIn>
          <h2 class="text-3xl font-bold text-neutral-900 text-center mb-12">
            Why Choose Us
          </h2>
        </AnimationsFadeIn>

        <AnimationsStaggerList class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            v-for="value in values"
            :key="value.title"
            class="bg-white rounded-xl p-6 shadow-lg"
          >
            <div class="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
              <UIcon
                :name="value.icon"
                class="w-6 h-6 text-primary-600"
              />
            </div>
            <h3 class="text-xl font-semibold text-neutral-900 mb-2">
              {{ value.title }}
            </h3>
            <p class="text-neutral-600">
              {{ value.description }}
            </p>
          </div>
        </AnimationsStaggerList>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimationsFadeIn>
          <h2 class="text-3xl font-bold text-neutral-900 text-center mb-12">
            Our Milestones
          </h2>
        </AnimationsFadeIn>

        <div class="relative">
          <div class="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-primary-200" />

          <div class="space-y-12">
            <div
              v-for="(milestone, index) in milestones"
              :key="milestone.year"
              class="relative flex items-center"
              :class="index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'"
            >
              <div
                class="w-1/2"
                :class="index % 2 === 0 ? 'pr-12 text-right' : 'pl-12 text-left'"
              >
                <div class="bg-white rounded-xl p-6 shadow-lg">
                  <span class="text-primary-600 font-bold text-xl">{{ milestone.year }}</span>
                  <h3 class="text-lg font-semibold text-neutral-900 mt-2">
                    {{ milestone.title }}
                  </h3>
                  <p class="text-neutral-600 mt-1">
                    {{ milestone.description }}
                  </p>
                </div>
              </div>
              <div class="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary-600 rounded-full border-4 border-white shadow" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="py-20 bg-neutral-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimationsFadeIn>
          <h2 class="text-3xl font-bold text-neutral-900 text-center mb-12">
            Certifications & Standards
          </h2>
        </AnimationsFadeIn>

        <AnimationsStaggerList class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div
            v-for="cert in certifications"
            :key="cert"
            class="bg-white rounded-xl p-6 text-center shadow-lg"
          >
            <UIcon
              name="i-lucide-award"
              class="w-10 h-10 text-primary-600 mx-auto mb-3"
            />
            <span class="font-semibold text-neutral-900">{{ cert }}</span>
          </div>
        </AnimationsStaggerList>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'About Us',
  description: 'Learn about our 28+ years of experience in packaging automation solutions for medical devices, pharmaceuticals, and more.'
})

const values = [
  {
    icon: 'i-lucide-target',
    title: 'Precision Engineering',
    description: 'Every solution is engineered with precision to meet the exact specifications of your production requirements.'
  },
  {
    icon: 'i-lucide-shield-check',
    title: 'Quality Assurance',
    description: 'We maintain the highest quality standards with rigorous testing and compliance certifications.'
  },
  {
    icon: 'i-lucide-lightbulb',
    title: 'Innovation Driven',
    description: 'Continuous R&D investment ensures we stay at the forefront of packaging technology.'
  },
  {
    icon: 'i-lucide-users',
    title: 'Customer Focus',
    description: 'Your success is our priority. We work closely with you to understand and solve your challenges.'
  },
  {
    icon: 'i-lucide-clock',
    title: 'Reliability',
    description: 'Our equipment is built to last, with proven track records of minimal downtime and maximum efficiency.'
  },
  {
    icon: 'i-lucide-headphones',
    title: '24/7 Support',
    description: 'Round-the-clock technical support ensures your operations never miss a beat.'
  }
]

const milestones = [
  { year: 1995, title: 'Company Founded', description: 'Started operations in Kuala Lumpur, Malaysia' },
  { year: 2005, title: 'Regional Expansion', description: 'Opened offices in Singapore and Thailand' },
  { year: 2010, title: 'ISO Certification', description: 'Achieved ISO 9001 and ISO 14001 certifications' },
  { year: 2015, title: '500th Installation', description: 'Completed 500th successful project installation' },
  { year: 2020, title: 'Industry 4.0', description: 'Launched smart factory solutions with IoT integration' },
  { year: 2025, title: 'Global Reach', description: 'Expanded to serve clients in 25+ countries' }
]

const certifications = [
  'ISO 9001:2015',
  'ISO 14001:2015',
  'ISO 13485:2016',
  'GMP Certified'
]
</script>
