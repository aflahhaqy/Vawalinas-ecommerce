// Wishlist Module - Wishlist Management
import api from '../../services/api'

export default {
  namespaced: true,

  state: () => ({
    items: [],
    loading: false,
    error: null,
    syncing: false
  }),

  getters: {
    // Wishlist items
    wishlistItems: (state) => state.items,
    
    // Item count
    itemCount: (state) => state.items.length,
    
    // Check if wishlist is empty
    isEmpty: (state) => state.items.length === 0,
    
    // Check if product is in wishlist
    isInWishlist: (state) => (productId) => {
      return state.items.some(item => item.product.id === productId)
    },
    
    // Get wishlist product IDs
    productIds: (state) => {
      return state.items.map(item => item.product.id)
    },
    
    // Get item by product ID
    getItemByProductId: (state) => (productId) => {
      return state.items.find(item => item.product.id === productId)
    },
    
    // Status
    isLoading: (state) => state.loading,
    isSyncing: (state) => state.syncing,
    error: (state) => state.error,
    
    // Get wishlist sorted by date added (newest first)
    sortedByDate: (state) => {
      return [...state.items].sort((a, b) => 
        new Date(b.addedAt) - new Date(a.addedAt)
      )
    },
    
    // Get wishlist sorted by price
    sortedByPrice: (state) => {
      return [...state.items].sort((a, b) => 
        (a.product.salePrice || a.product.price) - (b.product.salePrice || b.product.price)
      )
    }
  },

  mutations: {
    // Set wishlist items
    SET_WISHLIST_ITEMS(state, items) {
      state.items = items
    },
    
    // Add item to wishlist
    ADD_ITEM(state, product) {
      const exists = state.items.some(item => item.product.id === product.id)
      if (!exists) {
        state.items.push({
          product,
          addedAt: new Date().toISOString()
        })
      }
    },
    
    // Remove item from wishlist
    REMOVE_ITEM(state, productId) {
      state.items = state.items.filter(item => item.product.id !== productId)
    },
    
    // Toggle item (add if not exists, remove if exists)
    TOGGLE_ITEM(state, product) {
      const index = state.items.findIndex(item => item.product.id === product.id)
      if (index > -1) {
        state.items.splice(index, 1)
      } else {
        state.items.push({
          product,
          addedAt: new Date().toISOString()
        })
      }
    },
    
    // Clear wishlist
    CLEAR_WISHLIST(state) {
      state.items = []
    },
    
    // State mutations
    SET_LOADING(state, loading) {
      state.loading = loading
    },
    
    SET_ERROR(state, error) {
      state.error = error
    },
    
    CLEAR_ERROR(state) {
      state.error = null
    },
    
    SET_SYNCING(state, syncing) {
      state.syncing = syncing
    }
  },

  actions: {
    // Load wishlist from localStorage
    loadWishlist({ commit }) {
      if (process.client) {
        try {
          const wishlistData = localStorage.getItem('wishlist')
          if (wishlistData) {
            const items = JSON.parse(wishlistData)
            commit('SET_WISHLIST_ITEMS', items)
          }
        } catch (error) {
          console.error('Error loading wishlist:', error)
        }
      }
    },

    // Save wishlist to localStorage
    saveWishlist({ state }) {
      if (process.client) {
        try {
          localStorage.setItem('wishlist', JSON.stringify(state.items))
        } catch (error) {
          console.error('Error saving wishlist:', error)
        }
      }
    },

    // Add item to wishlist
    async addToWishlist({ commit, dispatch, getters, rootGetters }, product) {
      commit('CLEAR_ERROR')
      
      try {
        // Check if already in wishlist
        if (getters.isInWishlist(product.id)) {
          dispatch('notifications/addNotification', {
            type: 'info',
            message: `${product.name} is already in your wishlist`
          }, { root: true })
          return
        }
        
        commit('ADD_ITEM', product)
        await dispatch('saveWishlist')
        
        // Show success notification
        dispatch('notifications/addNotification', {
          type: 'success',
          message: `${product.name} added to wishlist!`,
          duration: 3000
        }, { root: true })
        
        // Sync with backend if user is authenticated
        if (rootGetters['auth/isAuthenticated']) {
          await dispatch('syncWishlist')
        }
      } catch (error) {
        const errorMessage = error.message || 'Failed to add item to wishlist'
        commit('SET_ERROR', errorMessage)
        
        dispatch('notifications/addNotification', {
          type: 'error',
          message: errorMessage
        }, { root: true })
      }
    },

    // Remove item from wishlist
    async removeFromWishlist({ commit, dispatch, rootGetters }, productId) {
      try {
        commit('REMOVE_ITEM', productId)
        await dispatch('saveWishlist')
        
        dispatch('notifications/addNotification', {
          type: 'info',
          message: 'Item removed from wishlist'
        }, { root: true })
        
        // Sync with backend if user is authenticated
        if (rootGetters['auth/isAuthenticated']) {
          await dispatch('syncWishlist')
        }
      } catch (error) {
        console.error('Error removing item:', error)
      }
    },

    // Toggle item in wishlist
    async toggleWishlist({ commit, dispatch, getters, rootGetters }, product) {
      const isInWishlist = getters.isInWishlist(product.id)
      
      commit('TOGGLE_ITEM', product)
      await dispatch('saveWishlist')
      
      // Show notification
      const message = isInWishlist 
        ? 'Item removed from wishlist'
        : `${product.name} added to wishlist!`
      
      dispatch('notifications/addNotification', {
        type: isInWishlist ? 'info' : 'success',
        message,
        duration: 3000
      }, { root: true })
      
      // Sync with backend if user is authenticated
      if (rootGetters['auth/isAuthenticated']) {
        await dispatch('syncWishlist')
      }
    },

    // Clear wishlist
    async clearWishlist({ commit, dispatch }) {
      commit('CLEAR_WISHLIST')
      await dispatch('saveWishlist')
      
      dispatch('notifications/addNotification', {
        type: 'info',
        message: 'Wishlist cleared'
      }, { root: true })
    },

    // Move item to cart
    async moveToCart({ dispatch, getters }, productId) {
      const item = getters.getItemByProductId(productId)
      
      if (!item) return
      
      try {
        // Add to cart
        await dispatch('cart/addToCart', {
          product: item.product,
          quantity: 1
        }, { root: true })
        
        // Remove from wishlist
        await dispatch('removeFromWishlist', productId)
        
        dispatch('notifications/addNotification', {
          type: 'success',
          message: `${item.product.name} moved to cart!`
        }, { root: true })
      } catch (error) {
        console.error('Error moving to cart:', error)
      }
    },

    // Move all items to cart
    async moveAllToCart({ state, dispatch }) {
      try {
        const promises = state.items.map(item => 
          dispatch('cart/addToCart', {
            product: item.product,
            quantity: 1
          }, { root: true })
        )
        
        await Promise.all(promises)
        await dispatch('clearWishlist')
        
        dispatch('notifications/addNotification', {
          type: 'success',
          message: 'All wishlist items moved to cart!'
        }, { root: true })
      } catch (error) {
        console.error('Error moving items to cart:', error)
      }
    },

    // Sync wishlist with backend
    async syncWishlist({ state, commit }) {
      commit('SET_SYNCING', true)
      
      try {
        const productIds = state.items.map(item => item.product.id)
        await api.wishlist.sync({ productIds })
      } catch (error) {
        console.error('Wishlist sync failed:', error)
      } finally {
        commit('SET_SYNCING', false)
      }
    },

    // Fetch wishlist from backend (for authenticated users)
    async fetchWishlist({ commit, dispatch }) {
      commit('SET_LOADING', true)
      
      try {
        const response = await api.wishlist.get()
        commit('SET_WISHLIST_ITEMS', response.data.items)
        await dispatch('saveWishlist')
      } catch (error) {
        console.error('Failed to fetch wishlist:', error)
      } finally {
        commit('SET_LOADING', false)
      }
    },

    // Check if wishlist items are still available
    async validateWishlist({ state, commit, dispatch }) {
      commit('SET_LOADING', true)
      
      try {
        const validatedItems = []
        let hasChanges = false
        
        for (const item of state.items) {
          try {
            // Fetch latest product data
            const response = await api.products.getById(item.product.id)
            const latestProduct = response.data
            
            // Check if product is still available
            if (latestProduct && latestProduct.stock > 0) {
              item.product = latestProduct
              validatedItems.push(item)
            } else {
              dispatch('notifications/addNotification', {
                type: 'warning',
                message: `${item.product.name} is no longer available`
              }, { root: true })
              hasChanges = true
            }
          } catch (error) {
            console.error(`Failed to validate product ${item.product.id}:`, error)
            hasChanges = true
          }
        }
        
        if (hasChanges) {
          commit('SET_WISHLIST_ITEMS', validatedItems)
          await dispatch('saveWishlist')
        }
        
        return validatedItems
      } catch (error) {
        console.error('Wishlist validation failed:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    }
  }
}
