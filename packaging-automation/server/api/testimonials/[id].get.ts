interface Testimonial {
  id: string
  author_name: string
  author_title?: string
  company_name?: string
  quote: string
  rating?: number
  avatar_url?: string
  featured: boolean
  is_active: boolean
  created_at: string
}

interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
}

export default defineEventHandler(async (event): Promise<ApiResponse<Testimonial>> => {
  try {
    const id = getRouterParam(event, 'id')

    if (!id) {
      return {
        success: false,
        error: 'Testimonial ID is required'
      }
    }

    const supabase = getSupabaseClient()

    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('id', id)
      .eq('is_active', true)
      .single()

    if (error) {
      console.error('Supabase error:', error)
      return {
        success: false,
        error: 'Testimonial not found'
      }
    }

    return {
      success: true,
      data: data as Testimonial
    }
  } catch {
    console.error('Testimonial API error')
    return {
      success: false,
      error: 'An unexpected error occurred'
    }
  }
})
