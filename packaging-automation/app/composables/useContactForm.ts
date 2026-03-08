export function useContactForm() {
  const form = reactive({
    name: '',
    email: '',
    company: '',
    phone: '',
    industry: '',
    message: ''
  })

  const errors = reactive({
    name: '',
    email: '',
    message: ''
  })

  const isSubmitting = ref(false)
  const isSuccess = ref(false)
  const errorMessage = ref('')

  const validate = (): boolean => {
    let isValid = true

    errors.name = ''
    errors.email = ''
    errors.message = ''

    if (!form.name.trim()) {
      errors.name = 'Name is required'
      isValid = false
    }

    if (!form.email.trim() || !form.email.includes('@')) {
      errors.email = 'Valid email is required'
      isValid = false
    }

    if (!form.message.trim()) {
      errors.message = 'Message is required'
      isValid = false
    }

    return isValid
  }

  const submit = async () => {
    if (!validate()) return false

    isSubmitting.value = true
    errorMessage.value = ''

    try {
      const response = await $fetch('/api/contact', {
        method: 'POST',
        body: form
      })

      if (response.success) {
        isSuccess.value = true
        reset()
        return true
      } else {
        errorMessage.value = response.error || 'Failed to submit form'
        return false
      }
    } catch {
      errorMessage.value = 'An unexpected error occurred'
      return false
    } finally {
      isSubmitting.value = false
    }
  }

  const reset = () => {
    form.name = ''
    form.email = ''
    form.company = ''
    form.phone = ''
    form.industry = ''
    form.message = ''
    errors.name = ''
    errors.email = ''
    errors.message = ''
    isSuccess.value = false
    errorMessage.value = ''
  }

  return {
    form,
    errors,
    isSubmitting,
    isSuccess,
    errorMessage,
    validate,
    submit,
    reset
  }
}
