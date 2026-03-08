<template>
  <div>
    <section class="relative py-20 bg-gradient-to-br from-primary-900 to-primary-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimationsFadeIn>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center mb-6">
            Contact Us
          </h1>
          <p class="text-xl text-white/80 text-center max-w-3xl mx-auto">
            Get in touch with our team to discuss your packaging automation needs
          </p>
        </AnimationsFadeIn>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <AnimationsFadeIn>
            <h2 class="text-3xl font-bold text-neutral-900 mb-8">
              Send Us a Message
            </h2>

            <form
              class="space-y-6"
              @submit.prevent="handleSubmit"
            >
              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-neutral-700 mb-2">
                    Name *
                  </label>
                  <UInput
                    v-model="form.name"
                    placeholder="Your name"
                    :error="errors.name"
                    required
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-neutral-700 mb-2">
                    Email *
                  </label>
                  <UInput
                    v-model="form.email"
                    type="email"
                    placeholder="your@email.com"
                    :error="errors.email"
                    required
                  />
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label class="block text-sm font-medium text-neutral-700 mb-2">
                    Company
                  </label>
                  <UInput
                    v-model="form.company"
                    placeholder="Company name"
                  />
                </div>
                <div>
                  <label class="block text-sm font-medium text-neutral-700 mb-2">
                    Phone
                  </label>
                  <UInput
                    v-model="form.phone"
                    type="tel"
                    placeholder="+60 12-345 6789"
                  />
                </div>
              </div>

              <div>
                <label class="block text-sm font-medium text-neutral-700 mb-2">
                  Industry
                </label>
                <USelect
                  v-model="form.industry"
                  :options="industries"
                  placeholder="Select your industry"
                />
              </div>

              <div>
                <label class="block text-sm font-medium text-neutral-700 mb-2">
                  Message *
                </label>
                <UTextarea
                  v-model="form.message"
                  placeholder="Tell us about your project or inquiry..."
                  :rows="5"
                  :error="errors.message"
                  required
                />
              </div>

              <UButton
                type="submit"
                color="primary"
                size="xl"
                block
                :loading="isSubmitting"
              >
                Send Message
              </UButton>
            </form>
          </AnimationsFadeIn>

          <AnimationsFadeIn :delay="200">
            <h2 class="text-3xl font-bold text-neutral-900 mb-8">
              Our Offices
            </h2>

            <div class="space-y-8">
              <div
                v-for="office in offices"
                :key="office.name"
                class="bg-neutral-50 rounded-xl p-6"
              >
                <h3 class="text-xl font-semibold text-neutral-900 mb-4">
                  {{ office.name }}
                </h3>

                <div class="space-y-3">
                  <div class="flex items-start gap-3">
                    <UIcon
                      name="i-lucide-map-pin"
                      class="w-5 h-5 text-primary-600 mt-0.5"
                    />
                    <span class="text-neutral-600">{{ office.address }}</span>
                  </div>
                  <div class="flex items-center gap-3">
                    <UIcon
                      name="i-lucide-phone"
                      class="w-5 h-5 text-primary-600"
                    />
                    <a
                      :href="`tel:${office.phone}`"
                      class="text-neutral-600 hover:text-primary-600"
                    >
                      {{ office.phone }}
                    </a>
                  </div>
                  <div class="flex items-center gap-3">
                    <UIcon
                      name="i-lucide-mail"
                      class="w-5 h-5 text-primary-600"
                    />
                    <a
                      :href="`mailto:${office.email}`"
                      class="text-neutral-600 hover:text-primary-600"
                    >
                      {{ office.email }}
                    </a>
                  </div>
                  <div class="flex items-center gap-3">
                    <UIcon
                      name="i-lucide-clock"
                      class="w-5 h-5 text-primary-600"
                    />
                    <span class="text-neutral-600">{{ office.hours }}</span>
                  </div>
                </div>
              </div>
            </div>
          </AnimationsFadeIn>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
useSeoMeta({
  title: 'Contact Us',
  description: 'Get in touch with our packaging automation experts. We are here to help you optimize your production line.'
})

const form = reactive({
  name: '',
  email: '',
  company: '',
  phone: '',
  industry: '',
  message: ''
})

const errors = reactive({
  name: '',
  email: '',
  message: ''
})

const isSubmitting = ref(false)

const industries = [
  { label: 'Medical Devices', value: 'medical_devices' },
  { label: 'Pharmaceuticals', value: 'pharmaceuticals' },
  { label: 'Gloves', value: 'gloves' },
  { label: 'FMCG', value: 'fmcg' },
  { label: 'Other', value: 'other' }
]

const offices = [
  {
    name: 'Malaysia HQ',
    address: 'Level 15, Tower A, Plaza Sentral, Jalan Stesen Sentral 5, 50470 Kuala Lumpur, Malaysia',
    phone: '+60 3-2267 8888',
    email: 'info@packaging-automation.com',
    hours: 'Mon - Fri: 9:00 AM - 6:00 PM (GMT+8)'
  },
  {
    name: 'Singapore Office',
    address: '1 Raffles Place, Tower 2, #30-61, Singapore 048616',
    phone: '+65 6234 5678',
    email: 'sg@packaging-automation.com',
    hours: 'Mon - Fri: 9:00 AM - 6:00 PM (GMT+8)'
  },
  {
    name: 'Thailand Office',
    address: 'Empire Tower, 195 Sathon Tai Road, Khwaeng Yan Nawa, Sathon, Bangkok 10120',
    phone: '+66 2 345 6789',
    email: 'th@packaging-automation.com',
    hours: 'Mon - Fri: 9:00 AM - 6:00 PM (GMT+7)'
  }
]

const handleSubmit = async () => {
  errors.name = ''
  errors.email = ''
  errors.message = ''

  if (!form.name.trim()) {
    errors.name = 'Name is required'
    return
  }

  if (!form.email.trim() || !form.email.includes('@')) {
    errors.email = 'Valid email is required'
    return
  }

  if (!form.message.trim()) {
    errors.message = 'Message is required'
    return
  }

  isSubmitting.value = true

  try {
    const response = await $fetch('/api/contact', {
      method: 'POST',
      body: form
    })

    if (response.success) {
      form.name = ''
      form.email = ''
      form.company = ''
      form.phone = ''
      form.industry = ''
      form.message = ''

      alert('Thank you! Your message has been sent successfully. We will get back to you soon.')
    } else {
      alert(response.error || 'Failed to send message. Please try again.')
    }
  } catch {
    alert('An error occurred. Please try again.')
  } finally {
    isSubmitting.value = false
  }
}
</script>
