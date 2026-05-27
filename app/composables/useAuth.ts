export const useAuth = () => {
  const user = useState<any>('user', () => null)
  const userFetched = useState<boolean>('userFetched', () => false)

  const fetchUser = async () => {
    try {
      const res = await $fetch('/api/auth/me')
      user.value = res
      userFetched.value = true
    } catch {
      user.value = null
      userFetched.value = true
    }
  }

  const login = async (email: string, password: string) => {
    const res = await $fetch('/api/auth/login', { method: 'POST', body: { email, password } })
    user.value = res
    userFetched.value = true
    return { success: true }
  }

  const register = async (email: string, password: string, name: string, specialization?: string) => {
    const res = await $fetch('/api/auth/register', { method: 'POST', body: { email, password, name, specialization } })
    user.value = res
    userFetched.value = true
    return { success: true }
  }

  const logout = async () => {
    await $fetch('/api/auth/logout', { method: 'POST' })
    user.value = null
    userFetched.value = false
    navigateTo('/login')
  }

  const updateProfile = async (data: { name?: string; specialization?: string }) => {
    const res = await $fetch('/api/auth/me', { method: 'PUT', body: data })
    user.value = res
    return res
  }

  return { user, userFetched, login, register, logout, fetchUser, updateProfile }
}