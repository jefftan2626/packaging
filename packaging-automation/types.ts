export interface Contact {
  id?: string
  name: string
  email: string
  company?: string
  phone?: string
  industry?: string
  message: string
  status?: 'new' | 'in_progress' | 'resolved' | 'archived'
  created_at?: string
  updated_at?: string
}

export interface ContactFormData {
  name: string
  email: string
  company?: string
  phone?: string
  industry?: string
  message: string
}

export interface Testimonial {
  id: string
  author_name: string
  author_title?: string
  company_name?: string
  quote: string
  rating?: number
  avatar_url?: string
  featured: boolean
  display_order: number
  is_active: boolean
  created_at: string
}

export interface BlogPost {
  id: string
  title: string
  slug: string
  excerpt?: string
  content: string
  cover_image?: string
  author_name: string
  author_email?: string
  tags?: string[]
  meta_title?: string
  meta_description?: string
  published: boolean
  published_at?: string
  view_count: number
  created_at: string
}

export interface Subscriber {
  id?: string
  email: string
  name?: string
  industry?: string
  subscribed?: boolean
  subscription_date?: string
}

export interface Inquiry {
  id?: string
  session_id?: string
  name: string
  email: string
  message: string
  source?: 'chat_widget' | 'contact_form' | 'email' | 'phone'
  status?: 'new' | 'in_progress' | 'resolved' | 'archived'
  created_at?: string
}

export interface Project {
  id: string
  title: string
  client_name?: string
  location?: string
  industry?: string
  description?: string
  images?: string[]
  featured: boolean
  completion_date?: string
  project_year?: number
  tags?: string[]
  is_active: boolean
  created_at: string
}

export interface Product {
  id: string
  name: string
  category: string
  application?: string
  description?: string
  specifications?: Record<string, unknown>
  images?: string[]
  brochure_url?: string
  featured: boolean
  is_active: boolean
  created_at: string
}

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: string
  message?: string
}

export interface PaginatedResponse<T> {
  success: boolean
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}
