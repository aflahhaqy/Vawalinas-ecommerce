// Cart Module - Shopping Cart Management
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
    // Cart items
    cartItems: (state) => state.items,
    
    // Cart count
    itemCount: (state) => {
      return state.items.reduce((total, item) => total + item.quantity, 0)
    },
    
    // Check if cart is empty
    isEmpty: (state) => state.items.length === 0,
    
    // Subtotal (before tax and shipping)
    subtotal: (state) => {
      return state.items.reduce((total, item) => {
        const price = item.product.salePrice || item.product.price
        return total + (price * item.quantity)
      }, 0)
    },
    
    // Tax calculation (example: 10%)
    tax: (state, getters) => {
      return getters.subtotal * 0.10
    },
    
    // Shipping calculation
    shipping: (state, getters) => {
      // Free shipping over $100
      if (getters.subtotal > 100) return 0
      return getters.isEmpty ? 0 : 10
    },
    
    // Total amount
    total: (state, getters) => {
      return getters.subtotal + getters.tax + getters.shipping
    },
    
    // Discount amount (if coupon applied)
    discount: (state) => {
      return state.items.reduce((total, item) => {
        if (item.product.onSale) {
          const discount = item.product.price - item.product.salePrice
          return total + (discount * item.quantity)
        }
        return total
      }, 0)
    },
    
    // Get item by product ID
    getItemByProductId: (state) => (productId) => {
      return state.items.find(item => item.product.id === productId)
    },
    
    // Check if product is in cart
    isInCart: (state) => (productId) => {
      return state.items.some(item => item.product.id === productId)
    },
    
    // Get item quantity by product ID
    getQuantity: (state) => (productId) => {
      const item = state.items.find(item => item.product.id === productId)
      return item ? item.quantity : 0
    },
    
    // Status
    isLoading: (state) => state.loading,
    isSyncing: (state) => state.syncing,
    error: (state) => state.error
  },

  mutations: {
    // Set cart items
    SET_CART_ITEMS(state, items) {
      state.items = items
    },
    
    // Add item to cart
    ADD_ITEM(state, { product, quantity = 1, variant = null }) {
      const existingItem = state.items.find(item => 
        item.product.id === product.id && 
        JSON.stringify(item.variant) === JSON.stringify(variant)
      )
      
      if (existingItem) {
        existingItem.quantity += quantity
      } else {
        state.items.push({
          product,
          quantity,
          variant,
          addedAt: new Date().toISOString()
        })
      }
    },
    
    // Remove item from cart
    REMOVE_ITEM(state, productId) {
      state.items = state.items.filter(item => item.product.id !== productId)
    },
    
    // Update item quantity
    UPDATE_QUANTITY(state, { productId, quantity }) {
      const item = state.items.find(item => item.product.id === productId)
      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter(item => item.product.id !== productId)
        } else {
          item.quantity = quantity
        }
      }
    },
    
    // Increment quantity
    INCREMENT_QUANTITY(state, productId) {
      const item = state.items.find(item => item.product.id === productId)
      if (item) {
        item.quantity++
      }
    },
    
    // Decrement quantity
    DECREMENT_QUANTITY(state, productId) {
      const item = state.items.find(item => item.product.id === productId)
      if (item && item.quantity > 1) {
        item.quantity--
      } else if (item && item.quantity === 1) {
        state.items = state.items.filter(item => item.product.id !== productId)
      }
    },
    
    // Clear cart
    CLEAR_CART(state) {
      state.items = []
    },
    
    // Update item variant
    UPDATE_VARIANT(state, { productId, variant }) {
      const item = state.items.find(item => item.product.id === productId)
      if (item) {
        item.variant = variant
      }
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
    // Load cart from localStorage
    loadCart({ commit }) {
      if (process.client) {
        try {
          const cartData = localStorage.getItem('cart')
          if (cartData) {
            const items = JSON.parse(cartData)
            commit('SET_CART_ITEMS', items)
          }
        } catch (error) {
          console.error('Error loading cart:', error)
        }
      }
    },

    // Save cart to localStorage
    saveCart({ state }) {
      if (process.client) {
        try {
          localStorage.setItem('cart', JSON.stringify(state.items))
        } catch (error) {
          console.error('Error saving cart:', error)
        }
      }
    },

    // Add item to cart
    async addToCart({ commit, dispatch, rootGetters }, { product, quantity = 1, variant = null }) {
      commit('CLEAR_ERROR')
      
      try {
        // Check stock availability
        if (product.stock < quantity) {
          throw new Error(`Only ${product.stock} items available in stock`)
        }
        
        commit('ADD_ITEM', { product, quantity, variant })
        await dispatch('saveCart')
        
        // Show success notification
        dispatch('notifications/addNotification', {
          type: 'success',
          message: `${product.name} added to cart!`,
          duration: 3000
        }, { root: true })
        
        // Sync with backend if user is authenticated
        if (rootGetters['auth/isAuthenticated']) {
          await dispatch('syncCart')
        }
      } catch (error) {
        const errorMessage = error.message || 'Failed to add item to cart'
        commit('SET_ERROR', errorMessage)
        
        dispatch('notifications/addNotification', {
          type: 'error',
          message: errorMessage
        }, { root: true })
      }
    },

    // Remove item from cart
    async removeFromCart({ commit, dispatch, rootGetters }, productId) {
      try {
        commit('REMOVE_ITEM', productId)
        await dispatch('saveCart')
        
        dispatch('notifications/addNotification', {
          type: 'info',
          message: 'Item removed from cart'
        }, { root: true })
        
        // Sync with backend if user is authenticated
        if (rootGetters['auth/isAuthenticated']) {
          await dispatch('syncCart')
        }
      } catch (error) {
        console.error('Error removing item:', error)
      }
    },

    // Update quantity
    async updateQuantity({ commit, dispatch, state, rootGetters }, { productId, quantity }) {
      try {
        const item = state.items.find(item => item.product.id === productId)
        
        if (!item) {
          throw new Error('Item not found in cart')
        }
        
        // Check stock
        if (quantity > item.product.stock) {
          throw new Error(`Only ${item.product.stock} items available`)
        }
        
        commit('UPDATE_QUANTITY', { productId, quantity })
        await dispatch('saveCart')
        
        // Sync with backend if user is authenticated
        if (rootGetters['auth/isAuthenticated']) {
          await dispatch('syncCart')
        }
      } catch (error) {
        const errorMessage = error.message || 'Failed to update quantity'
        
        dispatch('notifications/addNotification', {
          type: 'error',
          message: errorMessage
        }, { root: true })
      }
    },

    // Increment quantity
    async incrementQuantity({ commit, dispatch, rootGetters }, productId) {
      commit('INCREMENT_QUANTITY', productId)
      await dispatch('saveCart')
      
      if (rootGetters['auth/isAuthenticated']) {
        await dispatch('syncCart')
      }
    },

    // Decrement quantity
    async decrementQuantity({ commit, dispatch, rootGetters }, productId) {
      commit('DECREMENT_QUANTITY', productId)
      await dispatch('saveCart')
      
      if (rootGetters['auth/isAuthenticated']) {
        await dispatch('syncCart')
      }
    },

    // Clear cart
    async clearCart({ commit, dispatch }) {
      commit('CLEAR_CART')
      await dispatch('saveCart')
      
      dispatch('notifications/addNotification', {
        type: 'info',
        message: 'Cart cleared'
      }, { root: true })
    },

    // Sync cart with backend
    async syncCart({ state, commit, dispatch }) {
      commit('SET_SYNCING', true)
      
      try {
        // Send cart items to backend
        await api.cart.sync(state.items)
      } catch (error) {
        console.error('Cart sync failed:', error)
      } finally {
        commit('SET_SYNCING', false)
      }
    },

    // Fetch cart from backend (for authenticated users)
    async fetchCart({ commit, dispatch }) {
      commit('SET_LOADING', true)
      
      try {
        const response = await api.cart.get()
        commit('SET_CART_ITEMS', response.data.items)
        await dispatch('saveCart')
      } catch (error) {
        console.error('Failed to fetch cart:', error)
      } finally {
        commit('SET_LOADING', false)
      }
    },

    // Validate cart items (check stock, prices)
    async validateCart({ state, commit, dispatch }) {
      commit('SET_LOADING', true)
      
      try {
        const validatedItems = []
        let hasChanges = false
        
        for (const item of state.items) {
          // Fetch latest product data
          const response = await api.products.getById(item.product.id)
          const latestProduct = response.data
          
          // Check if product is still available
          if (!latestProduct || latestProduct.stock === 0) {
            dispatch('notifications/addNotification', {
              type: 'warning',
              message: `${item.product.name} is no longer available`
            }, { root: true })
            hasChanges = true
            continue
          }
          
          // Check stock
          if (item.quantity > latestProduct.stock) {
            item.quantity = latestProduct.stock
            dispatch('notifications/addNotification', {
              type: 'warning',
              message: `${item.product.name} quantity adjusted to available stock`
            }, { root: true })
            hasChanges = true
          }
          
          // Update product data (price may have changed)
          item.product = latestProduct
          validatedItems.push(item)
        }
        
        if (hasChanges) {
          commit('SET_CART_ITEMS', validatedItems)
          await dispatch('saveCart')
        }
        
        return validatedItems
      } catch (error) {
        console.error('Cart validation failed:', error)
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    }
  }
}
