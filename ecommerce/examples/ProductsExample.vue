<template>
  <div class="products-page">
    <!-- Filters Section -->
    <div class="filters">
      <h3>Filters</h3>
      
      <!-- Category Filter -->
      <div class="filter-group">
        <h4>Categories</h4>
        <select v-model="selectedCategory" @change="handleCategoryChange">
          <option :value="null">All Categories</option>
          <option
            v-for="category in categories"
            :key="category.id"
            :value="category.id"
          >
            {{ category.name }}
          </option>
        </select>
      </div>
      
      <!-- Sort -->
      <div class="filter-group">
        <h4>Sort By</h4>
        <select v-model="sortBy" @change="handleSortChange">
          <option value="newest">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="popular">Most Popular</option>
          <option value="rating">Highest Rated</option>
        </select>
      </div>
      
      <!-- Active Filters -->
      <div v-if="activeFiltersCount > 0" class="active-filters">
        <p>{{ activeFiltersCount }} filter(s) active</p>
        <button @click="resetFilters" class="btn-secondary">
          Reset Filters
        </button>
      </div>
    </div>
    
    <!-- Products Grid -->
    <div class="products-section">
      <div class="products-header">
        <h2>Products</h2>
        <p>{{ totalProducts }} products found</p>
      </div>
      
      <!-- Loading State -->
      <div v-if="loading" class="loading">
        Loading products...
      </div>
      
      <!-- Error State -->
      <div v-else-if="error" class="error">
        {{ error }}
      </div>
      
      <!-- Products Grid -->
      <div v-else-if="products.length > 0" class="products-grid">
        <div
          v-for="product in products"
          :key="product.id"
          class="product-card"
        >
          <img :src="product.image" :alt="product.name" />
          <h3>{{ product.name }}</h3>
          <p class="price">
            <span v-if="product.onSale" class="sale-price">
              ${{ product.salePrice }}
            </span>
            <span :class="{ 'old-price': product.onSale }">
              ${{ product.price }}
            </span>
          </p>
          <div class="rating">
            ⭐ {{ product.rating }} ({{ product.reviewCount }})
          </div>
          
          <!-- Actions -->
          <div class="actions">
            <button @click="addToCart(product)" class="btn-primary">
              Add to Cart
            </button>
            <button
              @click="toggleWishlist(product)"
              :class="['btn-icon', { active: isInWishlist(product.id) }]"
            >
              ❤️
            </button>
          </div>
        </div>
      </div>
      
      <!-- Empty State -->
      <div v-else class="empty">
        No products found
      </div>
      
      <!-- Pagination -->
      <div v-if="totalPages > 1" class="pagination">
        <button
          @click="changePage(currentPage - 1)"
          :disabled="currentPage === 1"
        >
          Previous
        </button>
        <span>Page {{ currentPage }} of {{ totalPages }}</span>
        <button
          @click="changePage(currentPage + 1)"
          :disabled="currentPage === totalPages"
        >
          Next
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'

export default {
  name: 'ProductsPage',
  
  data() {
    return {
      selectedCategory: null,
      sortBy: 'newest'
    }
  },
  
  computed: {
    // Map state from products module
    ...mapState('products', ['loading', 'error']),
    
    // Map getters from products module
    ...mapGetters('products', {
      products: 'paginatedProducts',
      categories: 'allCategories',
      activeFiltersCount: 'activeFiltersCount',
      totalProducts: 'totalProducts',
      currentPage: 'pagination',
      totalPages: 'pagination'
    }),
    
    // Map getters from wishlist module
    ...mapGetters('wishlist', ['isInWishlist'])
  },
  
  async mounted() {
    // Fetch products and categories on mount
    await this.fetchProducts()
    await this.fetchCategories()
  },
  
  methods: {
    // Map actions from products module
    ...mapActions('products', [
      'fetchProducts',
      'fetchCategories',
      'updateFilter',
      'updateSort',
      'changePage',
      'resetFilters'
    ]),
    
    // Map actions from cart module
    ...mapActions('cart', {
      addProductToCart: 'addToCart'
    }),
    
    // Map actions from wishlist module
    ...mapActions('wishlist', ['toggleWishlist']),
    
    handleCategoryChange() {
      this.updateFilter({
        key: 'category',
        value: this.selectedCategory
      })
    },
    
    handleSortChange() {
      this.updateSort(this.sortBy)
    },
    
    async addToCart(product) {
      await this.addProductToCart({
        product,
        quantity: 1
      })
    }
  }
}
</script>

<style scoped>
.products-page {
  display: flex;
  gap: 24px;
  padding: 20px;
}

.filters {
  width: 250px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 8px;
}

.filter-group {
  margin-bottom: 20px;
}

.filter-group h4 {
  margin-bottom: 8px;
}

select {
  width: 100%;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.products-section {
  flex: 1;
}

.products-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 24px;
}

.product-card {
  padding: 16px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.product-card img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  border-radius: 4px;
}

.price {
  font-size: 18px;
  font-weight: bold;
  margin: 8px 0;
}

.sale-price {
  color: #dc3545;
  margin-right: 8px;
}

.old-price {
  text-decoration: line-through;
  color: #999;
}

.actions {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}

.btn-primary {
  flex: 1;
  padding: 8px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn-icon {
  padding: 8px 12px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
}

.btn-icon.active {
  color: #dc3545;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-top: 24px;
}

.pagination button {
  padding: 8px 16px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.pagination button:disabled {
  background: #ccc;
  cursor: not-allowed;
}
</style>
