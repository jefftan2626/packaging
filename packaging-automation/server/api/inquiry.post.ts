import { z } from 'zod'

interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
}

const inquirySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  session_id: z.string().optional()
})

export default defineEventHandler(async (event): Promise<ApiResponse<{ id: string }>> => {
  try {
    const body = await readBody(event)

    const validated = inquirySchema.safeParse(body)
    if (!validated.success) {
      return {
        success: false,
        error: validated.error.issues[0]?.message || 'Validation failed'
      }
    }

    const supabase = getSupabaseClient()

    const { data, error } = await supabase
      .from('inquiries')
      .insert({
        name: validated.data.name,
        email: validated.data.email,
        message: validated.data.message,
        session_id: validated.data.session_id || null,
        source: 'chat_widget'
      })
      .select('id')
      .single()

    if (error) {
      console.error('Supabase error:', error)
      return {
        success: false,
        error: 'Failed to submit inquiry'
      }
    }

    return {
      success: true,
      data: { id: (data as { id: string }).id }
    }
  } catch {
    console.error('Inquiry API error')
    return {
      success: false,
      error: 'An unexpected error occurred'
    }
  }
})
