// Auth Module - Authentication & User Management
import api from '../../services/api'

export default {
  namespaced: true,

  state: () => ({
    user: null,
    token: null,
    isAuthenticated: false,
    loading: false,
    error: null,
    role: null, // 'admin', 'user', 'guest'
    permissions: []
  }),

  getters: {
    // User getters
    currentUser: (state) => state.user,
    isAuthenticated: (state) => state.isAuthenticated,
    userRole: (state) => state.role,
    userPermissions: (state) => state.permissions,
    
    // Status getters
    isLoading: (state) => state.loading,
    error: (state) => state.error,
    
    // Check specific permissions
    hasPermission: (state) => (permission) => {
      return state.permissions.includes(permission)
    },
    
    // Check if user is admin
    isAdmin: (state) => state.role === 'admin',
    
    // Get user initials for avatar
    userInitials: (state) => {
      if (!state.user) return ''
      const firstName = state.user.firstName || ''
      const lastName = state.user.lastName || ''
      return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
    },
    
    // Get full name
    fullName: (state) => {
      if (!state.user) return ''
      return `${state.user.firstName || ''} ${state.user.lastName || ''}`.trim()
    }
  },

  mutations: {
    // Auth mutations
    SET_USER(state, user) {
      state.user = user
      state.isAuthenticated = !!user
      state.role = user?.role || null
      state.permissions = user?.permissions || []
    },
    
    SET_TOKEN(state, token) {
      state.token = token
    },
    
    SET_LOADING(state, loading) {
      state.loading = loading
    },
    
    SET_ERROR(state, error) {
      state.error = error
    },
    
    CLEAR_ERROR(state) {
      state.error = null
    },
    
    LOGOUT(state) {
      state.user = null
      state.token = null
      state.isAuthenticated = false
      state.role = null
      state.permissions = []
      state.error = null
    },
    
    UPDATE_USER(state, userData) {
      state.user = { ...state.user, ...userData }
    }
  },

  actions: {
    // Initialize auth from storage
    async initAuth({ commit, dispatch }, { cookies } = {}) {
      try {
        // Try to get token from cookies (SSR) or localStorage (client)
        let token = null
        let user = null

        if (process.client) {
          token = localStorage.getItem('auth_token')
          const userStr = localStorage.getItem('user')
          user = userStr ? JSON.parse(userStr) : null
        } else if (cookies) {
          // Parse cookies on server-side
          const cookieObj = cookies.split(';').reduce((acc, cookie) => {
            const [key, value] = cookie.trim().split('=')
            acc[key] = value
            return acc
          }, {})
          token = cookieObj.auth_token
        }

        if (token && user) {
          commit('SET_TOKEN', token)
          commit('SET_USER', user)
          
          // Optionally validate token with server
          // await dispatch('validateToken')
        }
      } catch (error) {
        console.error('Auth initialization error:', error)
        dispatch('logout')
      }
    },

    // Login action
    async login({ commit, dispatch }, credentials) {
      commit('SET_LOADING', true)
      commit('CLEAR_ERROR')
      
      try {
        const response = await api.auth.login(credentials)
        const { user, token, refreshToken } = response.data

        // Store token
        commit('SET_TOKEN', token)
        commit('SET_USER', user)

        // Persist to localStorage
        if (process.client) {
          localStorage.setItem('auth_token', token)
          localStorage.setItem('user', JSON.stringify(user))
          if (refreshToken) {
            localStorage.setItem('refresh_token', refreshToken)
          }
        }

        // Show success notification
        dispatch('notifications/addNotification', {
          type: 'success',
          message: `Welcome back, ${user.firstName}!`
        }, { root: true })

        // Load user-specific data
        await dispatch('cart/syncCart', null, { root: true })
        await dispatch('wishlist/syncWishlist', null, { root: true })

        return response.data
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Login failed. Please check your credentials.'
        commit('SET_ERROR', errorMessage)
        
        dispatch('notifications/addNotification', {
          type: 'error',
          message: errorMessage
        }, { root: true })
        
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    // Register action
    async register({ commit, dispatch }, userData) {
      commit('SET_LOADING', true)
      commit('CLEAR_ERROR')
      
      try {
        const response = await api.auth.register(userData)
        const { user, token } = response.data

        // Store token and user
        commit('SET_TOKEN', token)
        commit('SET_USER', user)

        // Persist to localStorage
        if (process.client) {
          localStorage.setItem('auth_token', token)
          localStorage.setItem('user', JSON.stringify(user))
        }

        // Show success notification
        dispatch('notifications/addNotification', {
          type: 'success',
          message: 'Registration successful! Welcome to our store.'
        }, { root: true })

        return response.data
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Registration failed. Please try again.'
        commit('SET_ERROR', errorMessage)
        
        dispatch('notifications/addNotification', {
          type: 'error',
          message: errorMessage
        }, { root: true })
        
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    // Logout action
    async logout({ commit, dispatch }) {
      try {
        // Call logout API
        await api.auth.logout()
      } catch (error) {
        console.error('Logout API error:', error)
      } finally {
        // Clear state
        commit('LOGOUT')

        // Clear localStorage
        if (process.client) {
          localStorage.removeItem('auth_token')
          localStorage.removeItem('user')
          localStorage.removeItem('refresh_token')
        }

        // Clear cart and wishlist
        dispatch('cart/clearCart', null, { root: true })
        dispatch('wishlist/clearWishlist', null, { root: true })

        // Show notification
        dispatch('notifications/addNotification', {
          type: 'info',
          message: 'You have been logged out successfully.'
        }, { root: true })
      }
    },

    // Update profile
    async updateProfile({ commit, dispatch }, userData) {
      commit('SET_LOADING', true)
      commit('CLEAR_ERROR')
      
      try {
        const response = await api.auth.updateProfile(userData)
        const { user } = response.data

        commit('UPDATE_USER', user)

        // Update localStorage
        if (process.client) {
          localStorage.setItem('user', JSON.stringify(user))
        }

        dispatch('notifications/addNotification', {
          type: 'success',
          message: 'Profile updated successfully!'
        }, { root: true })

        return response.data
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Failed to update profile.'
        commit('SET_ERROR', errorMessage)
        
        dispatch('notifications/addNotification', {
          type: 'error',
          message: errorMessage
        }, { root: true })
        
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    // Validate token
    async validateToken({ commit, dispatch }) {
      try {
        const response = await api.auth.getProfile()
        const { user } = response.data
        commit('UPDATE_USER', user)
        return true
      } catch (error) {
        // Token invalid, logout
        await dispatch('logout')
        return false
      }
    },

    // Refresh token
    async refreshToken({ commit, state }) {
      try {
        const response = await api.auth.refreshToken()
        const { token } = response.data
        
        commit('SET_TOKEN', token)
        
        if (process.client) {
          localStorage.setItem('auth_token', token)
        }
        
        return token
      } catch (error) {
        console.error('Token refresh failed:', error)
        throw error
      }
    },

    // Forgot password
    async forgotPassword({ commit, dispatch }, email) {
      commit('SET_LOADING', true)
      commit('CLEAR_ERROR')
      
      try {
        await api.auth.forgotPassword(email)
        
        dispatch('notifications/addNotification', {
          type: 'success',
          message: 'Password reset link sent to your email.'
        }, { root: true })
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Failed to send reset link.'
        commit('SET_ERROR', errorMessage)
        
        dispatch('notifications/addNotification', {
          type: 'error',
          message: errorMessage
        }, { root: true })
        
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    // Reset password
    async resetPassword({ commit, dispatch }, { token, password }) {
      commit('SET_LOADING', true)
      commit('CLEAR_ERROR')
      
      try {
        await api.auth.resetPassword(token, password)
        
        dispatch('notifications/addNotification', {
          type: 'success',
          message: 'Password reset successful! Please login with your new password.'
        }, { root: true })
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Failed to reset password.'
        commit('SET_ERROR', errorMessage)
        
        dispatch('notifications/addNotification', {
          type: 'error',
          message: errorMessage
        }, { root: true })
        
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    }
  }
}
