// Orders Module - Order Management and History
import api from '../../services/api'

export default {
  namespaced: true,

  state: () => ({
    orders: [],
    currentOrder: null,
    loading: false,
    error: null,
    
    // Pagination
    currentPage: 1,
    totalPages: 1,
    totalOrders: 0,
    perPage: 10,
    
    // Filters
    statusFilter: null, // 'pending', 'processing', 'shipped', 'delivered', 'cancelled'
    dateFilter: null
  }),

  getters: {
    // Orders getters
    allOrders: (state) => state.orders,
    currentOrder: (state) => state.currentOrder,
    
    // Filtered orders
    filteredOrders: (state) => {
      let filtered = [...state.orders]
      
      if (state.statusFilter) {
        filtered = filtered.filter(order => order.status === state.statusFilter)
      }
      
      if (state.dateFilter) {
        const filterDate = new Date(state.dateFilter)
        filtered = filtered.filter(order => {
          const orderDate = new Date(order.createdAt)
          return orderDate.toDateString() === filterDate.toDateString()
        })
      }
      
      return filtered
    },
    
    // Get order by ID
    getOrderById: (state) => (orderId) => {
      return state.orders.find(order => order.id === orderId)
    },
    
    // Orders by status
    pendingOrders: (state) => state.orders.filter(o => o.status === 'pending'),
    processingOrders: (state) => state.orders.filter(o => o.status === 'processing'),
    shippedOrders: (state) => state.orders.filter(o => o.status === 'shipped'),
    deliveredOrders: (state) => state.orders.filter(o => o.status === 'delivered'),
    cancelledOrders: (state) => state.orders.filter(o => o.status === 'cancelled'),
    
    // Order counts
    totalOrdersCount: (state) => state.orders.length,
    pendingOrdersCount: (state, getters) => getters.pendingOrders.length,
    
    // Total spent
    totalSpent: (state) => {
      return state.orders
        .filter(o => o.status !== 'cancelled')
        .reduce((total, order) => total + order.total, 0)
    },
    
    // Recent orders (last 5)
    recentOrders: (state) => {
      return [...state.orders]
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 5)
    },
    
    // Check if has any orders
    hasOrders: (state) => state.orders.length > 0,
    
    // Status
    isLoading: (state) => state.loading,
    error: (state) => state.error,
    
    // Pagination
    pagination: (state) => ({
      currentPage: state.currentPage,
      totalPages: state.totalPages,
      totalOrders: state.totalOrders,
      perPage: state.perPage
    })
  },

  mutations: {
    // Orders mutations
    SET_ORDERS(state, orders) {
      state.orders = orders
    },
    
    ADD_ORDER(state, order) {
      state.orders.unshift(order) // Add to beginning
    },
    
    SET_CURRENT_ORDER(state, order) {
      state.currentOrder = order
    },
    
    UPDATE_ORDER(state, updatedOrder) {
      const index = state.orders.findIndex(o => o.id === updatedOrder.id)
      if (index !== -1) {
        state.orders.splice(index, 1, updatedOrder)
      }
      
      // Update current order if it's the same
      if (state.currentOrder && state.currentOrder.id === updatedOrder.id) {
        state.currentOrder = updatedOrder
      }
    },
    
    UPDATE_ORDER_STATUS(state, { orderId, status }) {
      const order = state.orders.find(o => o.id === orderId)
      if (order) {
        order.status = status
        order.updatedAt = new Date().toISOString()
      }
      
      if (state.currentOrder && state.currentOrder.id === orderId) {
        state.currentOrder.status = status
        state.currentOrder.updatedAt = new Date().toISOString()
      }
    },
    
    UPDATE_PAYMENT_STATUS(state, { orderId, paymentStatus }) {
      const order = state.orders.find(o => o.id === orderId)
      if (order) {
        order.paymentStatus = paymentStatus
        order.updatedAt = new Date().toISOString()
      }
      
      if (state.currentOrder && state.currentOrder.id === orderId) {
        state.currentOrder.paymentStatus = paymentStatus
        state.currentOrder.updatedAt = new Date().toISOString()
      }
    },
    
    // Pagination mutations
    SET_CURRENT_PAGE(state, page) {
      state.currentPage = page
    },
    
    SET_TOTAL_PAGES(state, pages) {
      state.totalPages = pages
    },
    
    SET_TOTAL_ORDERS(state, total) {
      state.totalOrders = total
    },
    
    // Filters
    SET_STATUS_FILTER(state, status) {
      state.statusFilter = status
    },
    
    SET_DATE_FILTER(state, date) {
      state.dateFilter = date
    },
    
    RESET_FILTERS(state) {
      state.statusFilter = null
      state.dateFilter = null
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
    }
  },

  actions: {
    // Create new order
    async createOrder({ commit, dispatch, rootGetters }, orderData) {
      commit('SET_LOADING', true)
      commit('CLEAR_ERROR')
      
      try {
        // Validate cart before creating order
        const cartItems = rootGetters['cart/cartItems']
        
        if (cartItems.length === 0) {
          throw new Error('Cart is empty')
        }
        
        // Prepare order data
        const order = {
          items: cartItems.map(item => ({
            productId: item.product.id,
            name: item.product.name,
            price: item.product.salePrice || item.product.price,
            quantity: item.quantity,
            variant: item.variant
          })),
          subtotal: rootGetters['cart/subtotal'],
          tax: rootGetters['cart/tax'],
          shipping: rootGetters['cart/shipping'],
          total: rootGetters['cart/total'],
          shippingAddress: orderData.shippingAddress,
          billingAddress: orderData.billingAddress || orderData.shippingAddress,
          paymentMethod: orderData.paymentMethod,
          ...orderData
        }
        
        // Create order via API
        const response = await api.orders.create(order)
        const createdOrder = response.data
        
        // Add to state
        commit('ADD_ORDER', createdOrder)
        commit('SET_CURRENT_ORDER', createdOrder)
        
        // Clear cart after successful order
        await dispatch('cart/clearCart', null, { root: true })
        
        // Show success notification
        dispatch('notifications/addNotification', {
          type: 'success',
          message: `Order #${createdOrder.orderNumber} created successfully!`,
          duration: 5000
        }, { root: true })
        
        return createdOrder
      } catch (error) {
        const errorMessage = error.response?.data?.message || error.message || 'Failed to create order'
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

    // Fetch all orders
    async fetchOrders({ commit, dispatch, state }, params = {}) {
      commit('SET_LOADING', true)
      commit('CLEAR_ERROR')
      
      try {
        const response = await api.orders.getAll({
          page: state.currentPage,
          limit: state.perPage,
          status: state.statusFilter,
          ...params
        })
        
        const { orders, pagination } = response.data
        
        commit('SET_ORDERS', orders)
        commit('SET_TOTAL_PAGES', pagination.totalPages)
        commit('SET_TOTAL_ORDERS', pagination.total)
        
        return response.data
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Failed to fetch orders'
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

    // Fetch single order by ID
    async fetchOrder({ commit, dispatch }, orderId) {
      commit('SET_LOADING', true)
      commit('CLEAR_ERROR')
      
      try {
        const response = await api.orders.getById(orderId)
        const order = response.data
        
        commit('SET_CURRENT_ORDER', order)
        commit('UPDATE_ORDER', order)
        
        return order
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Failed to fetch order'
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

    // Cancel order
    async cancelOrder({ commit, dispatch }, orderId) {
      commit('SET_LOADING', true)
      commit('CLEAR_ERROR')
      
      try {
        const response = await api.orders.cancel(orderId)
        const updatedOrder = response.data
        
        commit('UPDATE_ORDER', updatedOrder)
        
        dispatch('notifications/addNotification', {
          type: 'info',
          message: 'Order cancelled successfully'
        }, { root: true })
        
        return updatedOrder
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Failed to cancel order'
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

    // Update payment status
    async updatePaymentStatus({ commit, dispatch }, { orderId, status }) {
      try {
        const response = await api.orders.updatePaymentStatus(orderId, status)
        const updatedOrder = response.data
        
        commit('UPDATE_ORDER', updatedOrder)
        
        dispatch('notifications/addNotification', {
          type: 'success',
          message: `Payment status updated to ${status}`
        }, { root: true })
        
        return updatedOrder
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Failed to update payment status'
        
        dispatch('notifications/addNotification', {
          type: 'error',
          message: errorMessage
        }, { root: true })
        
        throw error
      }
    },

    // Track order (get tracking info)
    async trackOrder({ commit, dispatch }, orderId) {
      commit('SET_LOADING', true)
      
      try {
        const response = await api.orders.getById(orderId)
        commit('SET_CURRENT_ORDER', response.data)
        return response.data
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Failed to track order'
        
        dispatch('notifications/addNotification', {
          type: 'error',
          message: errorMessage
        }, { root: true })
        
        throw error
      } finally {
        commit('SET_LOADING', false)
      }
    },

    // Change page
    changePage({ commit, dispatch }, page) {
      commit('SET_CURRENT_PAGE', page)
      dispatch('fetchOrders')
    },

    // Apply status filter
    setStatusFilter({ commit, dispatch }, status) {
      commit('SET_STATUS_FILTER', status)
      commit('SET_CURRENT_PAGE', 1)
      dispatch('fetchOrders')
    },

    // Reset filters
    resetFilters({ commit, dispatch }) {
      commit('RESET_FILTERS')
      commit('SET_CURRENT_PAGE', 1)
      dispatch('fetchOrders')
    }
  }
}
