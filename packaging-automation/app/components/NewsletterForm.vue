<template>
  <div class="bg-white rounded-2xl shadow-lg p-8">
    <h3 class="text-2xl font-bold text-neutral-900 mb-2">
      Subscribe to Our Newsletter
    </h3>
    <p class="text-neutral-600 mb-6">
      Stay updated with the latest industry news and insights
    </p>

    <form
      class="space-y-4"
      @submit.prevent="handleSubmit"
    >
      <UInput
        v-model="form.email"
        type="email"
        placeholder="Enter your email"
        icon="i-lucide-mail"
        :error="errors.email"
        required
      />

      <UInput
        v-model="form.name"
        placeholder="Your name (optional)"
        icon="i-lucide-user"
      />

      <USelect
        v-model="form.industry"
        :options="industryOptions"
        placeholder="Select your industry (optional)"
      />

      <UButton
        type="submit"
        color="primary"
        block
        :loading="isSubmitting"
      >
        Subscribe
      </UButton>
    </form>

    <p class="text-xs text-neutral-500 mt-4">
      By subscribing, you agree to our Privacy Policy and consent to receive updates.
    </p>
  </div>
</template>

<script setup lang="ts">
const form = reactive({
  email: '',
  name: '',
  industry: ''
})

const errors = reactive({
  email: ''
})

const isSubmitting = ref(false)

const industryOptions = [
  { label: 'Medical Devices', value: 'medical_devices' },
  { label: 'Pharmaceuticals', value: 'pharmaceuticals' },
  { label: 'Gloves', value: 'gloves' },
  { label: 'FMCG', value: 'fmcg' },
  { label: 'Other', value: 'other' }
]

const handleSubmit = async () => {
  errors.email = ''

  if (!form.email.trim() || !form.email.includes('@')) {
    errors.email = 'Please enter a valid email address'
    return
  }

  isSubmitting.value = true

  try {
    const response = await $fetch('/api/subscribe', {
      method: 'POST',
      body: form
    })

    if (response.success) {
      form.email = ''
      form.name = ''
      form.industry = ''
      alert('Thank you for subscribing! You will receive our next newsletter soon.')
    } else {
      alert(response.error || 'Failed to subscribe. Please try again.')
    }
  } catch {
    alert('An error occurred. Please try again.')
  } finally {
    isSubmitting.value = false
  }
}
</script>
