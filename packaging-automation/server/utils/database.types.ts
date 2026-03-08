export interface Database {
  public: {
    Tables: {
      contacts: {
        Row: {
          id: string
          name: string
          email: string
          company: string | null
          phone: string | null
          industry: string | null
          message: string
          status: 'new' | 'in_progress' | 'resolved' | 'archived'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          company?: string | null
          phone?: string | null
          industry?: string | null
          message: string
          status?: 'new' | 'in_progress' | 'resolved' | 'archived'
          created_at?: string
          updated_at?: string
        }
      }
      testimonials: {
        Row: {
          id: string
          author_name: string
          author_title: string | null
          company_name: string | null
          quote: string
          rating: number | null
          avatar_url: string | null
          featured: boolean
          display_order: number
          is_active: boolean
          created_at: string
        }
      }
      blog_posts: {
        Row: {
          id: string
          title: string
          slug: string
          excerpt: string | null
          content: string
          cover_image: string | null
          author_name: string
          tags: string[] | null
          published: boolean
          published_at: string | null
          created_at: string
        }
      }
      subscribers: {
        Row: {
          id: string
          email: string
          name: string | null
          industry: string | null
          subscribed: boolean
          created_at: string
        }
      }
      inquiries: {
        Row: {
          id: string
          session_id: string | null
          name: string
          email: string
          message: string
          source: string
          status: string
          created_at: string
        }
      }
      projects: {
        Row: {
          id: string
          title: string
          client_name: string | null
          location: string | null
          industry: string | null
          description: string | null
          images: string[] | null
          featured: boolean
          project_year: number | null
          is_active: boolean
          created_at: string
        }
      }
      products: {
        Row: {
          id: string
          name: string
          category: string
          application: string | null
          description: string | null
          images: string[] | null
          featured: boolean
          is_active: boolean
          created_at: string
        }
      }
    }
  }
}
