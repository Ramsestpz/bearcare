export default defineNuxtPlugin(async (nuxtApp) => {
  const { user, userFetched, fetchUser } = useAuth()

  if (!userFetched.value && !user.value) {
    await fetchUser()
  }
})
