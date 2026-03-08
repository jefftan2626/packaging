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

interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export default defineEventHandler(async (event): Promise<PaginatedResponse<BlogPost>> => {
  try {
    const query = getQuery(event)
    const page = parseInt(query.page as string) || 1
    const limit = parseInt(query.limit as string) || 10
    const tag = query.tag as string
    const search = query.search as string

    const supabase = getSupabaseClient()

    let queryBuilder = supabase
      .from('blog_posts')
      .select('*', { count: 'exact' })
      .eq('published', true)

    if (tag) {
      queryBuilder = queryBuilder.contains('tags', [tag])
    }

    if (search) {
      queryBuilder = queryBuilder.or(`title.ilike.%${search}%,content.ilike.%${search}%`)
    }

    const from = (page - 1) * limit
    const to = from + limit - 1

    const { data, error, count } = await queryBuilder
      .order('published_at', { ascending: false })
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
      data: data as BlogPost[],
      total: count || 0,
      page,
      limit,
      totalPages: Math.ceil((count || 0) / limit)
    }
  } catch {
    console.error('Blog API error')
    return {
      success: false,
      data: [],
      total: 0,
      page: 1,
      limit: 10,
      totalPages: 0
    }
  }
})
