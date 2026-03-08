interface Product {
  id: string
  name: string
  category: string
  application?: string
  description?: string
  images?: string[]
  brochure_url?: string
  featured: boolean
  is_active: boolean
  created_at: string
}

interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export default defineEventHandler(async (event): Promise<PaginatedResponse<Product>> => {
  try {
    const query = getQuery(event)
    const page = parseInt(query.page as string) || 1
    const limit = parseInt(query.limit as string) || 12
    const category = query.category as string
    const application = query.application as string
    const featured = query.featured === 'true'

    const supabase = getSupabaseClient()

    let queryBuilder = supabase
      .from('products')
      .select('*', { count: 'exact' })
      .eq('is_active', true)

    if (featured) {
      queryBuilder = queryBuilder.eq('featured', true)
    }

    if (category) {
      queryBuilder = queryBuilder.eq('category', category)
    }

    if (application) {
      queryBuilder = queryBuilder.eq('application', application)
    }

    const from = (page - 1) * limit
    const to = from + limit - 1

    const { data, error, count } = await queryBuilder
      .order('display_order', { ascending: true })
      .order('created_at', { ascending: false })
      .range(from, to)

    if (error) {
      console.error('Supabase error:', error)
      return {
        success: false,
        data: [],
        total: 0,
        page,
        limit,
        totalPages: 0
      }
    }

    return {
      success: true,
      data: data as Product[],
      total: count || 0,
      page,
      limit,
      totalPages: Math.ceil((count || 0) / limit)
    }
  } catch {
    console.error('Products API error')
    return {
      success: false,
      data: [],
      total: 0,
      page: 1,
      limit: 12,
      totalPages: 0
    }
  }
})
