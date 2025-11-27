// Notifications Module - Toast/Alert Management
let notificationId = 0

export default {
  namespaced: true,

  state: () => ({
    notifications: [],
    maxNotifications: 5
  }),

  getters: {
    // All notifications
    allNotifications: (state) => state.notifications,
    
    // Active notifications (not dismissed)
    activeNotifications: (state) => {
      return state.notifications.filter(n => !n.dismissed)
    },
    
    // Notifications by type
    successNotifications: (state) => {
      return state.notifications.filter(n => n.type === 'success' && !n.dismissed)
    },
    
    errorNotifications: (state) => {
      return state.notifications.filter(n => n.type === 'error' && !n.dismissed)
    },
    
    warningNotifications: (state) => {
      return state.notifications.filter(n => n.type === 'warning' && !n.dismissed)
    },
    
    infoNotifications: (state) => {
      return state.notifications.filter(n => n.type === 'info' && !n.dismissed)
    },
    
    // Get notification by ID
    getNotificationById: (state) => (id) => {
      return state.notifications.find(n => n.id === id)
    },
    
    // Count notifications
    notificationCount: (state, getters) => {
      return getters.activeNotifications.length
    },
    
    // Check if has notifications
    hasNotifications: (state, getters) => {
      return getters.activeNotifications.length > 0
    }
  },

  mutations: {
    // Add notification
    ADD_NOTIFICATION(state, notification) {
      // Generate unique ID
      const id = ++notificationId
      
      const newNotification = {
        id,
        type: notification.type || 'info', // success, error, warning, info
        message: notification.message,
        title: notification.title || '',
        duration: notification.duration || 5000, // Auto-dismiss after 5 seconds
        dismissible: notification.dismissible !== false, // Can be manually dismissed
        action: notification.action || null, // Optional action button
        dismissed: false,
        createdAt: new Date().toISOString()
      }
      
      state.notifications.push(newNotification)
      
      // Limit number of notifications
      if (state.notifications.length > state.maxNotifications) {
        state.notifications.shift()
      }
      
      // Auto-dismiss if duration is set
      if (newNotification.duration > 0) {
        setTimeout(() => {
          const notification = state.notifications.find(n => n.id === id)
          if (notification) {
            notification.dismissed = true
          }
        }, newNotification.duration)
      }
    },
    
    // Remove notification
    REMOVE_NOTIFICATION(state, id) {
      state.notifications = state.notifications.filter(n => n.id !== id)
    },
    
    // Dismiss notification
    DISMISS_NOTIFICATION(state, id) {
      const notification = state.notifications.find(n => n.id === id)
      if (notification) {
        notification.dismissed = true
      }
    },
    
    // Dismiss all notifications
    DISMISS_ALL(state) {
      state.notifications.forEach(n => {
        n.dismissed = true
      })
    },
    
    // Clear all notifications
    CLEAR_ALL(state) {
      state.notifications = []
    },
    
    // Clear dismissed notifications
    CLEAR_DISMISSED(state) {
      state.notifications = state.notifications.filter(n => !n.dismissed)
    },
    
    // Update notification
    UPDATE_NOTIFICATION(state, { id, updates }) {
      const notification = state.notifications.find(n => n.id === id)
      if (notification) {
        Object.assign(notification, updates)
      }
    }
  },

  actions: {
    // Add notification
    addNotification({ commit }, notification) {
      commit('ADD_NOTIFICATION', notification)
    },
    
    // Success notification
    success({ commit }, message, options = {}) {
      commit('ADD_NOTIFICATION', {
        type: 'success',
        message,
        ...options
      })
    },
    
    // Error notification
    error({ commit }, message, options = {}) {
      commit('ADD_NOTIFICATION', {
        type: 'error',
        message,
        duration: 0, // Don't auto-dismiss errors
        ...options
      })
    },
    
    // Warning notification
    warning({ commit }, message, options = {}) {
      commit('ADD_NOTIFICATION', {
        type: 'warning',
        message,
        ...options
      })
    },
    
    // Info notification
    info({ commit }, message, options = {}) {
      commit('ADD_NOTIFICATION', {
        type: 'info',
        message,
        ...options
      })
    },
    
    // Remove notification
    removeNotification({ commit }, id) {
      commit('REMOVE_NOTIFICATION', id)
    },
    
    // Dismiss notification
    dismissNotification({ commit }, id) {
      commit('DISMISS_NOTIFICATION', id)
      
      // Remove after animation (e.g., 300ms)
      setTimeout(() => {
        commit('REMOVE_NOTIFICATION', id)
      }, 300)
    },
    
    // Dismiss all
    dismissAll({ commit }) {
      commit('DISMISS_ALL')
      
      // Clear after animation
      setTimeout(() => {
        commit('CLEAR_DISMISSED')
      }, 300)
    },
    
    // Clear all notifications
    clearAll({ commit }) {
      commit('CLEAR_ALL')
    },
    
    // Handle action
    handleAction({ commit, dispatch }, { id, action }) {
      if (typeof action === 'function') {
        action()
      } else if (action && action.handler) {
        action.handler()
      }
      
      // Dismiss notification after action
      dispatch('dismissNotification', id)
    },
    
    // Show loading notification
    showLoading({ commit }, message = 'Loading...') {
      commit('ADD_NOTIFICATION', {
        type: 'info',
        message,
        duration: 0,
        dismissible: false
      })
    },
    
    // Notification with action
    notifyWithAction({ commit }, { message, type = 'info', actionText, actionHandler, ...options }) {
      commit('ADD_NOTIFICATION', {
        type,
        message,
        action: {
          text: actionText,
          handler: actionHandler
        },
        ...options
      })
    },
    
    // Network error notification
    networkError({ dispatch }) {
      dispatch('error', 'Network error. Please check your connection and try again.', {
        title: 'Connection Error'
      })
    },
    
    // Unauthorized error notification
    unauthorizedError({ dispatch }) {
      dispatch('error', 'You are not authorized to perform this action. Please login.', {
        title: 'Unauthorized',
        action: {
          text: 'Login',
          handler: () => {
            // Navigate to login
            if (process.client) {
              window.location.href = '/login'
            }
          }
        }
      })
    },
    
    // Server error notification
    serverError({ dispatch }) {
      dispatch('error', 'Server error occurred. Please try again later.', {
        title: 'Server Error'
      })
    },
    
    // Validation error notification
    validationError({ dispatch }, errors) {
      const message = Array.isArray(errors)
        ? errors.join(', ')
        : typeof errors === 'string'
        ? errors
        : 'Validation failed'
      
      dispatch('error', message, {
        title: 'Validation Error'
      })
    }
  }
}
