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

interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export default defineEventHandler(async (event): Promise<PaginatedResponse<Project>> => {
  try {
    const query = getQuery(event)
    const page = parseInt(query.page as string) || 1
    const limit = parseInt(query.limit as string) || 12
    const industry = query.industry as string
    const year = query.year ? parseInt(query.year as string) : undefined
    const featured = query.featured === 'true'

    const supabase = getSupabaseClient()

    let queryBuilder = supabase
      .from('projects')
      .select('*', { count: 'exact' })
      .eq('is_active', true)

    if (featured) {
      queryBuilder = queryBuilder.eq('featured', true)
    }

    if (industry) {
      queryBuilder = queryBuilder.eq('industry', industry)
    }

    if (year) {
      queryBuilder = queryBuilder.eq('project_year', year)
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
      data: data as Project[],
      total: count || 0,
      page,
      limit,
      totalPages: Math.ceil((count || 0) / limit)
    }
  } catch {
    console.error('Projects API error')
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
