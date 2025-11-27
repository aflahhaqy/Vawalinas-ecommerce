// Root Vuex Store Configuration
// Compatible with both Nuxt.js and regular Vue applications

import Vue from 'vue'
import Vuex from 'vuex'

// Import modules
import auth from './modules/auth'
import products from './modules/products'
import cart from './modules/cart'
import wishlist from './modules/wishlist'
import orders from './modules/orders'
import notifications from './modules/notifications'

// Import plugins
import persistedState from './plugins/persistedState'

Vue.use(Vuex)

export const state = () => ({
  appName: 'E-Commerce Store',
  apiUrl: process.env.API_URL || 'http://localhost:3000/api',
  loading: false,
  initialized: false
})

export const getters = {
  appName: (state) => state.appName,
  apiUrl: (state) => state.apiUrl,
  isLoading: (state) => state.loading,
  isInitialized: (state) => state.initialized
}

export const mutations = {
  SET_LOADING(state, loading) {
    state.loading = loading
  },
  SET_INITIALIZED(state, initialized) {
    state.initialized = initialized
  }
}

export const actions = {
  // Nuxt.js specific: Called on server-side and client-side initialization
  async nuxtServerInit({ dispatch, commit }, { req, app }) {
    try {
      commit('SET_LOADING', true)
      
      // Initialize auth from cookies/session
      if (req && req.headers.cookie) {
        await dispatch('auth/initAuth', { cookies: req.headers.cookie })
      }
      
      // Load initial data if needed
      // await dispatch('products/fetchCategories')
      
      commit('SET_INITIALIZED', true)
    } catch (error) {
      console.error('Error during nuxtServerInit:', error)
      dispatch('notifications/addNotification', {
        type: 'error',
        message: 'Failed to initialize application'
      })
    } finally {
      commit('SET_LOADING', false)
    }
  },

  // Regular Vue app initialization
  async initializeApp({ dispatch, commit }) {
    try {
      commit('SET_LOADING', true)
      
      // Initialize auth from localStorage
      await dispatch('auth/initAuth')
      
      // Load cart from localStorage
      await dispatch('cart/loadCart')
      
      // Load wishlist from localStorage
      await dispatch('wishlist/loadWishlist')
      
      commit('SET_INITIALIZED', true)
    } catch (error) {
      console.error('Error during app initialization:', error)
      dispatch('notifications/addNotification', {
        type: 'error',
        message: 'Failed to initialize application'
      })
    } finally {
      commit('SET_LOADING', false)
    }
  }
}

// Create store instance
export default new Vuex.Store({
  state,
  getters,
  mutations,
  actions,
  modules: {
    auth,
    products,
    cart,
    wishlist,
    orders,
    notifications
  },
  plugins: [persistedState],
  strict: process.env.NODE_ENV !== 'production'
})

// For Nuxt.js - export as factory function
export const createStore = () => {
  return new Vuex.Store({
    state,
    getters,
    mutations,
    actions,
    modules: {
      auth,
      products,
      cart,
      wishlist,
      orders,
      notifications
    },
    plugins: [persistedState],
    strict: process.env.NODE_ENV !== 'production'
  })
}
