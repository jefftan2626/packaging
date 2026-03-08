export function useSupabase() {
  const { $supabase } = useNuxtApp()

  const testConnection = async () => {
    try {
      const { data, error } = await $supabase.from('contacts').select('count', { count: 'exact', head: true })
      if (error) throw error
      return { success: true, data }
    } catch (error) {
      console.error('Supabase connection error:', error)
      return { success: false, error }
    }
  }

  return {
    supabase: $supabase,
    testConnection
  }
}
