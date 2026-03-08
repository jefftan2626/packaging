export function useFetchTestimonials() {
  return useFetch('/api/testimonials')
}

export function useFetchProjects() {
  return useFetch('/api/projects?featured=true&limit=3')
}
