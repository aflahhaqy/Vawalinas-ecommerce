// Vuex Persisted State Plugin
// Automatically saves specific state modules to localStorage

export default (store) => {
  // List of modules to persist
  const persistedModules = ['auth', 'cart', 'wishlist']
  
  // Load persisted state on initialization
  if (process.client) {
    try {
      // Auth module
      const authToken = localStorage.getItem('auth_token')
      const userStr = localStorage.getItem('user')
      if (authToken && userStr) {
        const user = JSON.parse(userStr)
        store.commit('auth/SET_TOKEN', authToken)
        store.commit('auth/SET_USER', user)
      }
      
      // Cart module
      const cartStr = localStorage.getItem('cart')
      if (cartStr) {
        const cartItems = JSON.parse(cartStr)
        store.commit('cart/SET_CART_ITEMS', cartItems)
      }
      
      // Wishlist module
      const wishlistStr = localStorage.getItem('wishlist')
      if (wishlistStr) {
        const wishlistItems = JSON.parse(wishlistStr)
        store.commit('wishlist/SET_WISHLIST_ITEMS', wishlistItems)
      }
    } catch (error) {
      console.error('Error loading persisted state:', error)
    }
  }
  
  // Subscribe to store mutations
  store.subscribe((mutation, state) => {
    if (!process.client) return
    
    try {
      // Persist auth state
      if (mutation.type.startsWith('auth/')) {
        if (state.auth.token) {
          localStorage.setItem('auth_token', state.auth.token)
        }
        if (state.auth.user) {
          localStorage.setItem('user', JSON.stringify(state.auth.user))
        }
        if (mutation.type === 'auth/LOGOUT') {
          localStorage.removeItem('auth_token')
          localStorage.removeItem('user')
          localStorage.removeItem('refresh_token')
        }
      }
      
      // Persist cart state
      if (mutation.type.startsWith('cart/')) {
        localStorage.setItem('cart', JSON.stringify(state.cart.items))
      }
      
      // Persist wishlist state
      if (mutation.type.startsWith('wishlist/')) {
        localStorage.setItem('wishlist', JSON.stringify(state.wishlist.items))
      }
    } catch (error) {
      console.error('Error persisting state:', error)
    }
  })
}
