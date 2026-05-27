export default defineNuxtRouteMiddleware(async (to, from) => {
  const { user, userFetched, fetchUser } = useAuth();

  if (!userFetched.value) {
    await fetchUser();
  }

  if (!user.value) {
    return navigateTo('/login');
  }
});
