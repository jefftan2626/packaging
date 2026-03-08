<template>
  <div>
    <article class="py-20">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimationsFadeIn>
          <NuxtLink
            to="/blog"
            class="inline-flex items-center text-primary-600 hover:text-primary-700 mb-8"
          >
            <UIcon
              name="i-lucide-arrow-left"
              class="w-4 h-4 mr-2"
            />
            Back to Blog
          </NuxtLink>

          <div class="flex flex-wrap gap-2 mb-4">
            <span
              v-for="tag in post?.tags"
              :key="tag"
              class="px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full"
            >
              {{ tag }}
            </span>
          </div>

          <h1 class="text-4xl md:text-5xl font-bold text-neutral-900 mb-6">
            {{ post?.title }}
          </h1>

          <div class="flex items-center gap-4 text-neutral-500 mb-8">
            <span>{{ post?.author_name }}</span>
            <span>•</span>
            <span>{{ formatDate(post?.published_at) }}</span>
            <span>•</span>
            <span>{{ post?.view_count }} views</span>
          </div>
        </AnimationsFadeIn>

        <AnimationsFadeIn :delay="200">
          <div
            v-if="post?.cover_image"
            class="w-full h-64 md:h-96 rounded-2xl overflow-hidden mb-8"
          >
            <img
              :src="post.cover_image"
              :alt="post.title"
              class="w-full h-full object-cover"
            >
          </div>

          <div class="prose prose-lg max-w-none">
            <p v-html="post?.content" />
          </div>
        </AnimationsFadeIn>

        <div class="border-t border-neutral-200 mt-12 pt-8">
          <h3 class="text-xl font-semibold text-neutral-900 mb-6">
            Share this article
          </h3>
          <div class="flex gap-4">
            <UButton
              color="neutral"
              variant="outline"
              icon="i-simple-icons-twitter"
              @click="shareTwitter"
            >
              Twitter
            </UButton>
            <UButton
              color="neutral"
              variant="outline"
              icon="i-simple-icons-linkedin"
              @click="shareLinkedIn"
            >
              LinkedIn
            </UButton>
          </div>
        </div>
      </div>
    </article>
  </div>
</template>

<script setup lang="ts">
import type { BlogPost } from '~/types'

const route = useRoute()
const post = ref<BlogPost | null>(null)

const fetchPost = async () => {
  try {
    const response = await $fetch(`/api/blog/${route.params.slug}`)
    if (response.success) {
      post.value = response.data

      useSeoMeta({
        title: post.value.title,
        description: post.value.excerpt,
        ogTitle: post.value.title,
        ogDescription: post.value.excerpt
      })
    }
  } catch (error) {
    console.error('Failed to fetch post:', error)
  }
}

const formatDate = (date?: string) => {
  if (!date) return ''
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })
}

const shareTwitter = () => {
  const url = window.location.href
  window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.value?.title || '')}`, '_blank')
}

const shareLinkedIn = () => {
  const url = window.location.href
  window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, '_blank')
}

onMounted(() => {
  fetchPost()
})
</script>
