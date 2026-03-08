<template>
  <div>
    <section class="relative py-20 bg-gradient-to-br from-primary-900 to-primary-700">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimationsFadeIn>
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white text-center mb-6">
            Blog
          </h1>
          <p class="text-xl text-white/80 text-center max-w-3xl mx-auto">
            Insights and updates from the packaging automation industry
          </p>
        </AnimationsFadeIn>
      </div>
    </section>

    <section class="py-20 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row gap-8">
          <aside class="w-full md:w-64 flex-shrink-0">
            <div class="sticky top-24 space-y-6">
              <div>
                <UInput
                  v-model="searchQuery"
                  placeholder="Search articles..."
                  icon="i-lucide-search"
                  @input="handleSearch"
                />
              </div>

              <div>
                <h3 class="font-semibold text-neutral-900 mb-3">
                  Categories
                </h3>
                <div class="space-y-2">
                  <button
                    v-for="tag in tags"
                    :key="tag"
                    class="block w-full text-left px-3 py-2 rounded-lg text-sm transition-colors"
                    :class="selectedTag === tag ? 'bg-primary-100 text-primary-700' : 'text-neutral-600 hover:bg-neutral-100'"
                    @click="selectTag(tag)"
                  >
                    {{ tag }}
                  </button>
                </div>
              </div>
            </div>
          </aside>

          <div class="flex-1">
            <AnimationsStaggerList
              v-if="posts.length"
              class="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              <article
                v-for="post in posts"
                :key="post.id"
                class="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <NuxtLink :to="`/blog/${post.slug}`">
                  <div class="h-48 bg-neutral-100 relative overflow-hidden">
                    <img
                      v-if="post.cover_image"
                      :src="post.cover_image"
                      :alt="post.title"
                      class="w-full h-full object-cover"
                    >
                    <div
                      v-else
                      class="w-full h-full flex items-center justify-center"
                    >
                      <UIcon
                        name="i-lucide-file-text"
                        class="w-12 h-12 text-neutral-400"
                      />
                    </div>
                  </div>
                </NuxtLink>

                <div class="p-6">
                  <div class="flex flex-wrap gap-2 mb-3">
                    <span
                      v-for="tag in post.tags?.slice(0, 2)"
                      :key="tag"
                      class="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded-full"
                    >
                      {{ tag }}
                    </span>
                  </div>

                  <NuxtLink :to="`/blog/${post.slug}`">
                    <h2 class="text-xl font-semibold text-neutral-900 mb-2 hover:text-primary-600 transition-colors">
                      {{ post.title }}
                    </h2>
                  </NuxtLink>

                  <p class="text-neutral-600 text-sm mb-4 line-clamp-2">
                    {{ post.excerpt }}
                  </p>

                  <div class="flex items-center justify-between text-sm text-neutral-500">
                    <span>{{ post.author_name }}</span>
                    <span>{{ formatDate(post.published_at) }}</span>
                  </div>
                </div>
              </article>
            </AnimationsStaggerList>

            <div
              v-else
              class="text-center py-12"
            >
              <UIcon
                name="i-lucide-file-x"
                class="w-16 h-16 text-neutral-300 mx-auto mb-4"
              />
              <p class="text-neutral-500">
                No articles found
              </p>
            </div>

            <div
              v-if="totalPages > 1"
              class="flex justify-center mt-12 gap-2"
            >
              <UButton
                v-for="page in totalPages"
                :key="page"
                :color="currentPage === page ? 'primary' : 'neutral'"
                :variant="currentPage === page ? 'solid' : 'outline'"
                size="sm"
                @click="goToPage(page)"
              >
                {{ page }}
              </UButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import type { BlogPost } from '~/types'

useSeoMeta({
  title: 'Blog',
  description: 'Stay updated with the latest insights, trends, and news in packaging automation.'
})

const posts = ref<BlogPost[]>([])
const currentPage = ref(1)
const totalPages = ref(1)
const searchQuery = ref('')
const selectedTag = ref('')
const tags = ['All', 'Industry News', 'Technology', 'Case Studies', 'Tips & Guides']

const fetchPosts = async () => {
  try {
    const params: Record<string, string | number> = {
      page: currentPage.value,
      limit: 6
    }

    if (searchQuery.value) {
      params.search = searchQuery.value
    }

    if (selectedTag.value && selectedTag.value !== 'All') {
      params.tag = selectedTag.value
    }

    const response = await $fetch('/api/blog', { query: params })
    if (response.success) {
      posts.value = response.data
      totalPages.value = response.totalPages
    }
  } catch (error) {
    console.error('Failed to fetch posts:', error)
    posts.value = [
      {
        id: '1',
        title: 'The Future of Packaging Automation',
        slug: 'future-of-packaging-automation',
        excerpt: 'Explore how AI and IoT are revolutionizing the packaging industry.',
        content: '',
        author_name: 'John Smith',
        tags: ['Technology', 'Industry News'],
        published: true,
        published_at: new Date().toISOString(),
        view_count: 0,
        created_at: new Date().toISOString()
      },
      {
        id: '2',
        title: 'Case Study: High-Speed Glove Packaging',
        slug: 'case-study-high-speed-glove-packaging',
        excerpt: 'How we helped Top Glove increase efficiency by 40%.',
        content: '',
        author_name: 'Sarah Chen',
        tags: ['Case Studies'],
        published: true,
        published_at: new Date(Date.now() - 86400000).toISOString(),
        view_count: 0,
        created_at: new Date().toISOString()
      },
      {
        id: '3',
        title: '5 Tips for Maintaining Your Packaging Line',
        slug: '5-tips-maintaining-packaging-line',
        excerpt: 'Essential maintenance tips to maximize uptime and productivity.',
        content: '',
        author_name: 'Ahmad Razak',
        tags: ['Tips & Guides'],
        published: true,
        published_at: new Date(Date.now() - 172800000).toISOString(),
        view_count: 0,
        created_at: new Date().toISOString()
      }
    ]
  }
}

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

const handleSearch = () => {
  currentPage.value = 1
  fetchPosts()
}

const selectTag = (tag: string) => {
  selectedTag.value = tag
  currentPage.value = 1
  fetchPosts()
}

const goToPage = (page: number) => {
  currentPage.value = page
  fetchPosts()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  fetchPosts()
})
</script>
