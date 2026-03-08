<template>
  <section class="py-20 bg-neutral-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div
        ref="header"
        class="text-center mb-16"
      >
        <h2 class="text-3xl md:text-4xl font-bold text-neutral-900 mb-4">
          Featured Projects
        </h2>
        <p class="text-lg text-neutral-600 max-w-2xl mx-auto">
          Explore our successful implementations across various industries
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="(project, index) in projects"
          :key="project.id"
          :ref="el => projectRefs[index] = el as HTMLElement"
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
            <h3 class="text-xl font-semibold text-neutral-900 mb-2 group-hover:text-primary-600 transition-colors">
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
      </div>

      <div
        ref="ctaButton"
        class="text-center mt-12"
      >
        <UButton
          to="/gallery/projects"
          size="xl"
          color="primary"
          variant="outline"
          icon="i-lucide-arrow-right"
          trailing
        >
          View All Projects
        </UButton>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Project {
  id: string
  title: string
  client_name?: string
  location?: string
  industry?: string
  description?: string
  images?: string[]
  featured: boolean
  project_year?: number
  is_active: boolean
  created_at: string
}

const { fadeInUp, staggerFadeInUp } = useAnime()

const header = ref<HTMLElement | null>(null)
const projectRefs = ref<HTMLElement[]>([])
const ctaButton = ref<HTMLElement | null>(null)
const projects = ref<Project[]>([])

const fetchProjects = async () => {
  try {
    const response = await $fetch('/api/projects?featured=true&limit=3')
    if (response.success && response.data) {
      projects.value = response.data
    }
  } catch (error) {
    console.error('Failed to fetch projects:', error)
    projects.value = [
      {
        id: '1',
        title: 'High-Speed Glove Packaging Line',
        client_name: 'Top Glove Corporation',
        location: 'Malaysia',
        industry: 'Gloves',
        description: 'Fully automated packaging line handling 500 gloves per minute with integrated quality inspection.',
        images: [],
        featured: true,
        project_year: 2025,
        is_active: true,
        created_at: new Date().toISOString()
      },
      {
        id: '2',
        title: 'Medical Device Packaging System',
        client_name: 'MedTech Innovations',
        location: 'Singapore',
        industry: 'Medical Devices',
        description: 'Clean room compatible packaging solution for surgical instruments with traceability.',
        images: [],
        featured: true,
        project_year: 2024,
        is_active: true,
        created_at: new Date().toISOString()
      },
      {
        id: '3',
        title: 'Pharmaceutical Blister Packaging',
        client_name: 'PharmaCorp Ltd',
        location: 'Thailand',
        industry: 'Pharmaceuticals',
        description: 'GMP-compliant blister packaging line with serialization and tamper-evident features.',
        images: [],
        featured: true,
        project_year: 2024,
        is_active: true,
        created_at: new Date().toISOString()
      }
    ]
  }
}

onMounted(() => {
  fetchProjects()
  fadeInUp(header.value, 0)
  staggerFadeInUp(projectRefs.value, 100)
  fadeInUp(ctaButton.value, 400)
})
</script>
