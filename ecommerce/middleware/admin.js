// Admin Middleware - Restrict access to admin-only routes
export default function ({ store, redirect, route }) {
  // Check if user is authenticated
  const isAuthenticated = store.getters['auth/isAuthenticated']
  const isAdmin = store.getters['auth/isAdmin']
  
  // If not authenticated, redirect to login
  if (!isAuthenticated) {
    store.dispatch('notifications/unauthorizedError')
    return redirect(`/login?redirect=${encodeURIComponent(route.fullPath)}`)
  }
  
  // If authenticated but not admin, redirect to home
  if (!isAdmin) {
    store.dispatch('notifications/error', 'Access denied. Admin privileges required.')
    return redirect('/')
  }
}
