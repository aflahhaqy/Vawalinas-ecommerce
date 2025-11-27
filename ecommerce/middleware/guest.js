// Guest Middleware - Redirect authenticated users away from guest-only pages
export default function ({ store, redirect }) {
  const isAuthenticated = store.getters['auth/isAuthenticated']
  
  // If user is authenticated, redirect to home
  if (isAuthenticated) {
    return redirect('/')
  }
}
