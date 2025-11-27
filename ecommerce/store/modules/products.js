// Products Module - Product Listing, Filtering, Search
import api from '../../services/api'

export default {
  namespaced: true,

  state: () => ({
    // Product data
    products: [],
    product: null,
    categories: [],
    featuredProducts: [],
    bestSellers: [],
    
    // Pagination
    currentPage: 1,
    totalPages: 1,
    totalProducts: 0,
    perPage: 12,
    
    // Filters
    filters: {
      category: null,
      priceRange: { min: 0, max: 10000 },
      brands: [],
      rating: 0,
      inStock: false,
      onSale: false
    },
    
    // Sorting
    sortBy: 'newest', // newest, price-asc, price-desc, popular, rating
    
    // Search
    searchQuery: '',
    searchResults: [],
    
    // State management
    loading: false,
    error: null,
    categoriesLoading: false
  }),

  getters: {
    // Product getters
    allProducts: (state) => state.products,
    currentProduct: (state) => state.product,
    featuredProducts: (state) => state.featuredProducts,
    bestSellers: (state) => state.bestSellers,
    
    // Categories
    allCategories: (state) => state.categories,
    categoryById: (state) => (id) => {
      return state.categories.find(cat => cat.id === id)
    },
    
    // Filtered and sorted products
    filteredProducts: (state) => {
      let filtered = [...state.products]
      
      // Apply category filter
      if (state.filters.category) {
        filtered = filtered.filter(p => p.categoryId === state.filters.category)
      }
      
      // Apply price range filter
      filtered = filtered.filter(p => 
        p.price >= state.filters.priceRange.min && 
        p.price <= state.filters.priceRange.max
      )
      
      // Apply brand filter
      if (state.filters.brands.length > 0) {
        filtered = filtered.filter(p => state.filters.brands.includes(p.brand))
      }
      
      // Apply rating filter
      if (state.filters.rating > 0) {
        filtered = filtered.filter(p => p.rating >= state.filters.rating)
      }
      
      // Apply stock filter
      if (state.filters.inStock) {
        filtered = filtered.filter(p => p.stock > 0)
      }
      
      // Apply sale filter
      if (state.filters.onSale) {
        filtered = filtered.filter(p => p.onSale === true)
      }
      
      // Apply sorting
      switch (state.sortBy) {
        case 'price-asc':
          filtered.sort((a, b) => a.price - b.price)
          break
        case 'price-desc':
          filtered.sort((a, b) => b.price - a.price)
          break
        case 'popular':
          filtered.sort((a, b) => b.sales - a.sales)
          break
        case 'rating':
          filtered.sort((a, b) => b.rating - a.rating)
          break
        case 'newest':
        default:
          filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      }
      
      return filtered
    },
    
    // Pagination
    paginatedProducts: (state, getters) => {
      const start = (state.currentPage - 1) * state.perPage
      const end = start + state.perPage
      return getters.filteredProducts.slice(start, end)
    },
    
    pagination: (state) => ({
      currentPage: state.currentPage,
      totalPages: state.totalPages,
      totalProducts: state.totalProducts,
      perPage: state.perPage
    }),
    
    // Search
    searchResults: (state) => state.searchResults,
    hasSearchResults: (state) => state.searchResults.length > 0,
    
    // Status
    isLoading: (state) => state.loading,
    error: (state) => state.error,
    categoriesLoading: (state) => state.categoriesLoading,
    
    // Active filters count
    activeFiltersCount: (state) => {
      let count = 0
      if (state.filters.category) count++
      if (state.filters.brands.length > 0) count++
      if (state.filters.rating > 0) count++
      if (state.filters.inStock) count++
      if (state.filters.onSale) count++
      return count
    },
    
    // Available brands (from loaded products)
    availableBrands: (state) => {
      const brands = new Set(state.products.map(p => p.brand))
      return Array.from(brands).sort()
    },
    
    // Price range (from loaded products)
    priceRange: (state) => {
      if (state.products.length === 0) return { min: 0, max: 10000 }
      const prices = state.products.map(p => p.price)
      return {
        min: Math.floor(Math.min(...prices)),
        max: Math.ceil(Math.max(...prices))
      }
    }
  },

  mutations: {
    // Products mutations
    SET_PRODUCTS(state, products) {
      state.products = products
    },
    
    SET_PRODUCT(state, product) {
      state.product = product
    },
    
    SET_CATEGORIES(state, categories) {
      state.categories = categories
    },
    
    SET_FEATURED_PRODUCTS(state, products) {
      state.featuredProducts = products
    },
    
    SET_BEST_SELLERS(state, products) {
      state.bestSellers = products
    },
    
    // Pagination mutations
    SET_CURRENT_PAGE(state, page) {
      state.currentPage = page
    },
    
    SET_TOTAL_PAGES(state, pages) {
      state.totalPages = pages
    },
    
    SET_TOTAL_PRODUCTS(state, total) {
      state.totalProducts = total
    },
    
    SET_PER_PAGE(state, perPage) {
      state.perPage = perPage
    },
    
    // Filter mutations
    SET_FILTER(state, { key, value }) {
      state.filters[key] = value
    },
    
    SET_CATEGORY_FILTER(state, categoryId) {
      state.filters.category = categoryId
    },
    
    SET_PRICE_RANGE(state, range) {
      state.filters.priceRange = range
    },
    
    SET_BRAND_FILTER(state, brands) {
      state.filters.brands = brands
    },
    
    ADD_BRAND_FILTER(state, brand) {
      if (!state.filters.brands.includes(brand)) {
        state.filters.brands.push(brand)
      }
    },
    
    REMOVE_BRAND_FILTER(state, brand) {
      state.filters.brands = state.filters.brands.filter(b => b !== brand)
    },
    
    RESET_FILTERS(state) {
      state.filters = {
        category: null,
        priceRange: { min: 0, max: 10000 },
        brands: [],
        rating: 0,
        inStock: false,
        onSale: false
      }
    },
    
    // Sorting mutations
    SET_SORT_BY(state, sortBy) {
      state.sortBy = sortBy
    },
    
    // Search mutations
    SET_SEARCH_QUERY(state, query) {
      state.searchQuery = query
    },
    
    SET_SEARCH_RESULTS(state, results) {
      state.searchResults = results
    },
    
    CLEAR_SEARCH(state) {
      state.searchQuery = ''
      state.searchResults = []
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
    
    SET_CATEGORIES_LOADING(state, loading) {
      state.categoriesLoading = loading
    }
  },

  actions: {
    // Fetch all products
    async fetchProducts({ commit, dispatch, state }, params = {}) {
      commit('SET_LOADING', true)
      commit('CLEAR_ERROR')
      
      try {
        const response = await api.products.getAll({
          page: state.currentPage,
          limit: state.perPage,
          ...params
        })
        
        const { products, pagination } = response.data
        
        commit('SET_PRODUCTS', products)
        commit('SET_TOTAL_PAGES', pagination.totalPages)
        commit('SET_TOTAL_PRODUCTS', pagination.total)
        
        return response.data
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Failed to fetch products'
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

    // Fetch single product by ID
    async fetchProduct({ commit, dispatch }, productId) {
      commit('SET_LOADING', true)
      commit('CLEAR_ERROR')
      
      try {
        const response = await api.products.getById(productId)
        commit('SET_PRODUCT', response.data)
        return response.data
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Failed to fetch product'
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

    // Fetch categories
    async fetchCategories({ commit, dispatch }) {
      commit('SET_CATEGORIES_LOADING', true)
      
      try {
        const response = await api.products.getCategories()
        commit('SET_CATEGORIES', response.data)
        return response.data
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Failed to fetch categories'
        
        dispatch('notifications/addNotification', {
          type: 'error',
          message: errorMessage
        }, { root: true })
        
        throw error
      } finally {
        commit('SET_CATEGORIES_LOADING', false)
      }
    },

    // Fetch products by category
    async fetchProductsByCategory({ commit, dispatch, state }, categoryId) {
      commit('SET_LOADING', true)
      commit('CLEAR_ERROR')
      commit('SET_CATEGORY_FILTER', categoryId)
      
      try {
        const response = await api.products.getByCategory(categoryId, {
          page: state.currentPage,
          limit: state.perPage
        })
        
        const { products, pagination } = response.data
        
        commit('SET_PRODUCTS', products)
        commit('SET_TOTAL_PAGES', pagination.totalPages)
        commit('SET_TOTAL_PRODUCTS', pagination.total)
        
        return response.data
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Failed to fetch products'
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

    // Search products
    async searchProducts({ commit, dispatch, state }, query) {
      commit('SET_LOADING', true)
      commit('SET_SEARCH_QUERY', query)
      commit('CLEAR_ERROR')
      
      try {
        const response = await api.products.search(query, {
          page: state.currentPage,
          limit: state.perPage
        })
        
        const { products, pagination } = response.data
        
        commit('SET_SEARCH_RESULTS', products)
        commit('SET_TOTAL_PAGES', pagination.totalPages)
        commit('SET_TOTAL_PRODUCTS', pagination.total)
        
        return response.data
      } catch (error) {
        const errorMessage = error.response?.data?.message || 'Search failed'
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

    // Fetch featured products
    async fetchFeaturedProducts({ commit, dispatch }) {
      try {
        const response = await api.products.getFeatured()
        commit('SET_FEATURED_PRODUCTS', response.data)
        return response.data
      } catch (error) {
        console.error('Failed to fetch featured products:', error)
      }
    },

    // Fetch best sellers
    async fetchBestSellers({ commit, dispatch }) {
      try {
        const response = await api.products.getBestSellers()
        commit('SET_BEST_SELLERS', response.data)
        return response.data
      } catch (error) {
        console.error('Failed to fetch best sellers:', error)
      }
    },

    // Update filters
    updateFilter({ commit, dispatch }, { key, value }) {
      commit('SET_FILTER', { key, value })
      commit('SET_CURRENT_PAGE', 1) // Reset to first page
      dispatch('fetchProducts')
    },

    // Update sort
    updateSort({ commit, dispatch }, sortBy) {
      commit('SET_SORT_BY', sortBy)
      commit('SET_CURRENT_PAGE', 1)
      // No need to fetch again, sorting is done client-side
    },

    // Change page
    changePage({ commit, dispatch }, page) {
      commit('SET_CURRENT_PAGE', page)
      dispatch('fetchProducts')
    },

    // Reset filters
    resetFilters({ commit, dispatch }) {
      commit('RESET_FILTERS')
      commit('SET_CURRENT_PAGE', 1)
      dispatch('fetchProducts')
    },

    // Clear search
    clearSearch({ commit }) {
      commit('CLEAR_SEARCH')
    }
  }
}
