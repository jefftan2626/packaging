<template>
  <nav class="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Logo -->
        <div class="flex-shrink-0">
          <NuxtLink
            to="/"
            class="text-xl font-bold text-primary-700"
          >
            Packaging Automation
          </NuxtLink>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex space-x-8">
          <NuxtLink
            to="/"
            class="text-neutral-600 hover:text-primary-600 transition-colors"
          >
            Home
          </NuxtLink>
          <NuxtLink
            to="/about"
            class="text-neutral-600 hover:text-primary-600 transition-colors"
          >
            About
          </NuxtLink>
          <NuxtLink
            to="/gallery"
            class="text-neutral-600 hover:text-primary-600 transition-colors"
          >
            Gallery
          </NuxtLink>
          <NuxtLink
            to="/blog"
            class="text-neutral-600 hover:text-primary-600 transition-colors"
          >
            Blog
          </NuxtLink>
          <NuxtLink
            to="/contact"
            class="text-neutral-600 hover:text-primary-600 transition-colors"
          >
            Contact
          </NuxtLink>
        </div>

        <!-- CTA Button -->
        <div class="hidden md:flex">
          <UButton
            to="/contact"
            color="primary"
            variant="solid"
          >
            Get Quote
          </UButton>
        </div>

        <!-- Mobile menu button -->
        <div class="md:hidden">
          <UButton
            icon="i-lucide-menu"
            color="neutral"
            variant="ghost"
            @click="isMobileMenuOpen = true"
          />
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <LayoutMobileMenu v-model="isMobileMenuOpen" />
  </nav>
</template>

<script setup lang="ts">
const isMobileMenuOpen = ref(false)
</script>
