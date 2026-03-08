<template>
  <div>
    <section class="relative py-20 bg-gradient-to-br from-primary-900 to-primary-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimationsFadeIn>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center mb-6">
            Gallery
          </h1>
          <p class="text-xl text-white/80 text-center max-w-3xl mx-auto">
            Explore our successful projects and product offerings
          </p>
        </AnimationsFadeIn>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <UTabs
          :items="tabs"
          class="w-full"
        >
          <template #projects>
            <div class="mt-8">
              <div class="flex flex-wrap gap-4 mb-8">
                <USelect
                  v-model="projectFilters.industry"
                  :options="industryOptions"
                  placeholder="Filter by Industry"
                  class="w-48"
                  @change="fetchProjects"
                />
                <USelect
                  v-model="projectFilters.year"
                  :options="yearOptions"
                  placeholder="Filter by Year"
                  class="w-36"
                  @change="fetchProjects"
                />
              </div>

              <AnimationsStaggerList class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div
                  v-for="project in projects"
                  :key="project.id"
                  class="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  <div class="relative h-56 overflow-hidden">
                    <img
                      v-if="project.images?.[0]"
                      :src="project.images[0]"
                      :alt="project.title"
                      class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    >
                    <div
                      v-else
                      class="w-full h-full bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center"
                    >
                      <UIcon
                        name="i-lucide-image"
                        class="w-12 h-12 text-primary-400"
                      />
                    </div>
                    <div class="absolute top-4 left-4">
                      <span class="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-primary-700">
                        {{ project.industry }}
                      </span>
                    </div>
                  </div>
                  <div class="p-6">
                    <h3 class="text-xl font-semibold text-neutral-900 mb-2">
                      {{ project.title }}
                    </h3>
                    <div class="flex items-center text-neutral-500 text-sm mb-3">
                      <UIcon
                        name="i-lucide-map-pin"
                        class="w-4 h-4 mr-1"
                      />
                      {{ project.location }}
                    </div>
                    <p class="text-neutral-600 text-sm line-clamp-2">
                      {{ project.description }}
                    </p>
                  </div>
                </div>
              </AnimationsStaggerList>
            </div>
          </template>

          <template #products>
            <div class="mt-8">
              <div class="flex flex-wrap gap-4 mb-8">
                <USelect
                  v-model="productFilters.category"
                  :options="categoryOptions"
                  placeholder="Filter by Category"
                  class="w-48"
                  @change="fetchProducts"
                />
              </div>

              <AnimationsStaggerList class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div
                  v-for="product in products"
                  :key="product.id"
                  class="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  <div class="relative h-56 overflow-hidden bg-neutral-100">
                    <img
                      v-if="product.images?.[0]"
                      :src="product.images[0]"
                      :alt="product.name"
                      class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    >
                    <div
                      v-else
                      class="w-full h-full flex items-center justify-center"
                    >
                      <UIcon
                        name="i-lucide-package"
                        class="w-12 h-12 text-neutral-400"
                      />
                    </div>
                    <div
                      v-if="product.featured"
                      class="absolute top-4 right-4"
                    >
                      <span class="px-3 py-1 bg-primary-600 text-white rounded-full text-sm font-medium">
                        Featured
                      </span>
                    </div>
                  </div>
                  <div class="p-6">
                    <span class="text-sm text-primary-600 font-medium">
                      {{ product.category }}
                    </span>
                    <h3 class="text-xl font-semibold text-neutral-900 mb-2 mt-1">
                      {{ product.name }}
                    </h3>
                    <p class="text-neutral-600 text-sm line-clamp-2">
                      {{ product.description }}
                    </p>
                    <UButton
                      v-if="product.brochure_url"
                      :to="product.brochure_url"
                      color="primary"
                      variant="outline"
                      size="sm"
                      class="mt-4"
                      icon="i-lucide-download"
                    >
                      Download Brochure
                    </UButton>
                  </div>
                </div>
              </AnimationsStaggerList>
            </div>
          </template>
        </UTabs>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { Project, Product } from '~/types'

useSeoMeta({
  title: 'Gallery',
  description: 'Browse our portfolio of successful packaging automation projects and product offerings.'
})

const tabs = ['Projects', 'Products']

const projects = ref<Project[]>([])
const products = ref<Product[]>([])

const projectFilters = reactive({
  industry: '',
  year: ''
})

const productFilters = reactive({
  category: ''
})

const industryOptions = [
  { label: 'All Industries', value: '' },
  { label: 'Medical Devices', value: 'Medical Devices' },
  { label: 'Pharmaceuticals', value: 'Pharmaceuticals' },
  { label: 'Gloves', value: 'Gloves' },
  { label: 'FMCG', value: 'FMCG' }
]

const yearOptions = [
  { label: 'All Years', value: '' },
  { label: '2025', value: '2025' },
  { label: '2024', value: '2024' },
  { label: '2023', value: '2023' }
]

const categoryOptions = [
  { label: 'All Categories', value: '' },
  { label: 'Cartoning Machines', value: 'Cartoning Machines' },
  { label: 'Case Packers', value: 'Case Packers' },
  { label: 'Palletizers', value: 'Palletizers' },
  { label: 'Labeling Systems', value: 'Labeling Systems' }
]

const fetchProjects = async () => {
  try {
    const params: Record<string, string | number> = { limit: 12 }
    if (projectFilters.industry) params.industry = projectFilters.industry
    if (projectFilters.year) params.year = projectFilters.year

    const response = await $fetch('/api/projects', { query: params })
    if (response.success) {
      projects.value = response.data
    }
  } catch (error) {
    console.error('Failed to fetch projects:', error)
    projects.value = []
  }
}

const fetchProducts = async () => {
  try {
    const params: Record<string, string | number> = { limit: 12 }
    if (productFilters.category) params.category = productFilters.category

    const response = await $fetch('/api/products', { query: params })
    if (response.success) {
      products.value = response.data
    }
  } catch (error) {
    console.error('Failed to fetch products:', error)
    products.value = []
  }
}

onMounted(() => {
  fetchProjects()
  fetchProducts()
})
</script>
