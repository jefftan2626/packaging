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

export default defineEventHandler(async (): Promise<ApiResponse<Testimonial[]>> => {
  try {
    const supabase = getSupabaseClient()

    const { data, error } = await supabase
      .from('testimonials')
      .select('*')
      .eq('is_active', true)
      .order('display_order', { ascending: true })
      .order('created_at', { ascending: false })

    if (error) {
      console.error('Supabase error:', error)
      return {
        success: false,
        error: 'Failed to fetch testimonials'
      }
    }

    return {
      success: true,
      data: data as Testimonial[]
    }
  } catch {
    console.error('Testimonials API error')
    return {
      success: false,
      error: 'An unexpected error occurred'
    }
  }
})
