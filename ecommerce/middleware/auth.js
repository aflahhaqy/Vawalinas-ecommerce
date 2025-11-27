// Auth Middleware - Protect routes that require authentication
export default function ({ store, redirect, route }) {
  // Check if user is authenticated
  const isAuthenticated = store.getters['auth/isAuthenticated']
  
  // List of public routes that don't require authentication
  const publicRoutes = ['/login', '/register', '/forgot-password', '/reset-password']
  
  // If user is not authenticated and trying to access protected route
  if (!isAuthenticated && !publicRoutes.includes(route.path)) {
    // Store the intended destination
    const intendedRoute = route.fullPath
    
    // Show notification
    store.dispatch('notifications/info', 'Please login to continue')
    
    // Redirect to login with return URL
    return redirect(`/login?redirect=${encodeURIComponent(intendedRoute)}`)
  }
  
  // If user is authenticated and trying to access login/register
  if (isAuthenticated && publicRoutes.includes(route.path)) {
    return redirect('/')
  }
}
