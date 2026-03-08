interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt?: string
  content: string
  cover_image?: string
  author_name: string
  tags?: string[]
  published: boolean
  published_at?: string
  view_count: number
  created_at: string
}

interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
}

export default defineEventHandler(async (event): Promise<ApiResponse<BlogPost>> => {
  try {
    const slug = getRouterParam(event, 'slug')

    if (!slug) {
      return {
        success: false,
        error: 'Blog post slug is required'
      }
    }

    const supabase = getSupabaseClient()

    const { data, error } = await supabase
      .from('blog_posts')
      .select('*')
      .eq('slug', slug)
      .eq('published', true)
      .single()

    if (error) {
      console.error('Supabase error:', error)
      return {
        success: false,
        error: 'Blog post not found'
      }
    }

    const postData = data as BlogPost
    await supabase
      .from('blog_posts')
      .update({ view_count: (postData.view_count || 0) + 1 })
      .eq('id', postData.id)

    return {
      success: true,
      data: postData
    }
  } catch {
    console.error('Blog post API error')
    return {
      success: false,
      error: 'An unexpected error occurred'
    }
  }
})
