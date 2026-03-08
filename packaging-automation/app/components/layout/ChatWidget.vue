<template>
  <Teleport to="body">
    <!-- Floating Chat Button -->
    <button
      v-if="!isOpen"
      class="fixed bottom-6 right-6 z-50 w-14 h-14 bg-primary-600 hover:bg-primary-700 text-white rounded-full shadow-lg flex items-center justify-center transition-all hover:scale-110"
      @click="isOpen = true"
    >
      <UIcon
        name="i-lucide-message-circle"
        class="w-6 h-6"
      />
    </button>

    <!-- Chat Modal -->
    <div
      v-if="isOpen"
      class="fixed bottom-6 right-6 z-50 w-96 bg-white rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden"
    >
      <!-- Header -->
      <div class="bg-primary-600 px-6 py-4 flex justify-between items-center">
        <h3 class="text-white font-semibold">
          Chat with us
        </h3>
        <div class="flex gap-2">
          <button
            class="text-white/80 hover:text-white transition-colors"
            @click="isMinimized = !isMinimized"
          >
            <UIcon
              :name="isMinimized ? 'i-lucide-maximize-2' : 'i-lucide-minimize-2'"
              class="w-5 h-5"
            />
          </button>
          <button
            class="text-white/80 hover:text-white transition-colors"
            @click="isOpen = false"
          >
            <UIcon
              name="i-lucide-x"
              class="w-5 h-5"
            />
          </button>
        </div>
      </div>

      <!-- Chat Content -->
      <div
        v-show="!isMinimized"
        class="p-6"
      >
        <p class="text-neutral-600 text-sm mb-4">
          Have questions? Send us a message and we'll get back to you.
        </p>

        <form
          class="space-y-4"
          @submit.prevent="handleSubmit"
        >
          <UInput
            v-model="form.name"
            placeholder="Your Name"
            icon="i-lucide-user"
            required
          />
          <UInput
            v-model="form.email"
            type="email"
            placeholder="Your Email"
            icon="i-lucide-mail"
            required
          />
          <UTextarea
            v-model="form.message"
            placeholder="Your Message"
            :rows="3"
            required
          />
          <UButton
            type="submit"
            color="primary"
            block
            :loading="isSubmitting"
          >
            Send Message
          </UButton>
        </form>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
const isOpen = ref(false)
const isMinimized = ref(false)
const isSubmitting = ref(false)

const form = reactive({
  name: '',
  email: '',
  message: ''
})

const handleSubmit = async () => {
  isSubmitting.value = true

  try {
    // TODO: Implement inquiry submission API
    await $fetch('/api/inquiry', {
      method: 'POST',
      body: form
    })

    // Reset form
    form.name = ''
    form.email = ''
    form.message = ''

    // Show success message
    alert('Thank you! Your message has been sent.')
    isOpen.value = false
  } catch (error) {
    console.error('Error sending message:', error)
    alert('Failed to send message. Please try again.')
  } finally {
    isSubmitting.value = false
  }
}
</script>
