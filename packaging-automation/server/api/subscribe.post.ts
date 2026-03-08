import { z } from 'zod'

interface ApiResponse<T = unknown> {
  success: boolean
  data?: T
  error?: string
}

const subscribeSchema = z.object({
  email: z.string().email('Invalid email address'),
  name: z.string().optional(),
  industry: z.string().optional()
})

export default defineEventHandler(async (event): Promise<ApiResponse<{ id: string }>> => {
  try {
    const body = await readBody(event)

    const validated = subscribeSchema.safeParse(body)
    if (!validated.success) {
      return {
        success: false,
        error: validated.error.issues[0]?.message || 'Validation failed'
      }
    }

    const supabase = getSupabaseClient()

    const { data: existing } = await supabase
      .from('subscribers')
      .select('id, subscribed')
      .eq('email', validated.data.email)
      .single()

    if (existing) {
      if ((existing as { subscribed: boolean }).subscribed) {
        return {
          success: false,
          error: 'You are already subscribed'
        }
      }

      const { error } = await supabase
        .from('subscribers')
        .update({
          subscribed: true,
          name: validated.data.name || null,
          industry: validated.data.industry || null,
          subscription_date: new Date().toISOString()
        })
        .eq('id', (existing as { id: string }).id)

      if (error) {
        return {
          success: false,
          error: 'Failed to resubscribe'
        }
      }

      return {
        success: true,
        data: { id: (existing as { id: string }).id }
      }
    }

    const { data, error } = await supabase
      .from('subscribers')
      .insert({
        email: validated.data.email,
        name: validated.data.name || null,
        industry: validated.data.industry || null
      })
      .select('id')
      .single()

    if (error) {
      console.error('Supabase error:', error)
      return {
        success: false,
        error: 'Failed to subscribe'
      }
    }

    return {
      success: true,
      data: { id: (data as { id: string }).id }
    }
  } catch {
    return {
      success: false,
      error: 'An unexpected error occurred'
    }
  }
})
