<template>
  <Teleport to="body">
    <!-- Backdrop -->
    <Transition
      enter-active-class="transition-opacity duration-300"
      enter-from-class="opacity-0"
      enter-to-class="opacity-100"
      leave-active-class="transition-opacity duration-300"
      leave-from-class="opacity-100"
      leave-to-class="opacity-0"
    >
      <div
        v-if="modelValue"
        class="fixed inset-0 bg-black/50 z-50"
        @click="close"
      />
    </Transition>

    <!-- Drawer -->
    <Transition
      enter-active-class="transition-transform duration-300 ease-out"
      enter-from-class="translate-x-full"
      enter-to-class="translate-x-0"
      leave-active-class="transition-transform duration-300 ease-in"
      leave-from-class="translate-x-0"
      leave-to-class="translate-x-full"
    >
      <div
        v-if="modelValue"
        class="fixed top-0 right-0 h-full w-80 bg-white z-50 shadow-2xl"
      >
        <!-- Header -->
        <div class="flex justify-between items-center p-4 border-b border-neutral-200">
          <h2 class="text-lg font-semibold">
            Menu
          </h2>
          <UButton
            icon="i-lucide-x"
            color="neutral"
            variant="ghost"
            @click="close"
          />
        </div>

        <!-- Navigation Links -->
        <nav class="p-4">
          <ul class="space-y-2">
            <li>
              <NuxtLink
                to="/"
                class="block px-4 py-3 text-neutral-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                @click="close"
              >
                Home
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/about"
                class="block px-4 py-3 text-neutral-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                @click="close"
              >
                About
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/gallery"
                class="block px-4 py-3 text-neutral-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                @click="close"
              >
                Gallery
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/blog"
                class="block px-4 py-3 text-neutral-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                @click="close"
              >
                Blog
              </NuxtLink>
            </li>
            <li>
              <NuxtLink
                to="/contact"
                class="block px-4 py-3 text-neutral-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                @click="close"
              >
                Contact
              </NuxtLink>
            </li>
          </ul>

          <!-- CTA Button -->
          <div class="mt-6">
            <UButton
              to="/contact"
              color="primary"
              block
              @click="close"
            >
              Get Quote
            </UButton>
          </div>
        </nav>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
interface Props {
  modelValue: boolean
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const close = () => {
  emit('update:modelValue', false)
}

// Close on escape key
onMounted(() => {
  const handleEscape = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && props.modelValue) {
      close()
    }
  }

  document.addEventListener('keydown', handleEscape)

  onUnmounted(() => {
    document.removeEventListener('keydown', handleEscape)
  })
})

// Lock body scroll when menu is open
watch(() => props.modelValue, (isOpen) => {
  if (isOpen) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
})
</script>
