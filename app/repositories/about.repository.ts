export const useAboutRepository = () => {
  const api = useApi()

  return {
    getAboutPage: () => api<any>('/About'),
    getAbout: () => api<any>('/About'),
  }
}
