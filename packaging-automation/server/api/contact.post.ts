import { z } from 'zod'

interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
}

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  company: z.string().optional(),
  phone: z.string().optional(),
  industry: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters')
})

export default defineEventHandler(async (event): Promise<ApiResponse<{ id: string }>> => {
  try {
    const body = await readBody(event)

    const validated = contactSchema.safeParse(body)
    if (!validated.success) {
      return {
        success: false,
        error: validated.error.issues[0]?.message || 'Validation failed'
      }
    }

    const supabase = getSupabaseClient()

    const { data, error } = await supabase
      .from('contact_submissions')
      .insert({
        name: validated.data.name,
        email: validated.data.email,
        subject: validated.data.industry || null,
        message: validated.data.message
      })
      .select('id')
      .single()

    if (error) {
      console.error('Supabase error:', error)
      return {
        success: false,
        error: 'Failed to submit contact form'
      }
    }

    return {
      success: true,
      data: { id: (data as { id: string }).id }
    }
  } catch {
    console.error('Contact API error')
    return {
      success: false,
      error: 'An unexpected error occurred'
    }
  }
})
