# Quick Start Guide - Vuex E-Commerce Store

## 🚀 Getting Started in 5 Minutes

### Step 1: Install Dependencies

```bash
npm install vuex axios
```

### Step 2: Set Up Environment

Create `.env` file in project root:

```env
API_URL=http://localhost:3000/api
```

### Step 3: Import Store (Choose Your Framework)

#### For Nuxt.js:
The store is auto-loaded! Just add to `nuxt.config.ts`:

```typescript
export default defineNuxtConfig({
  modules: ['@nuxtjs/axios'],
  
  axios: {
    baseURL: process.env.API_URL || 'http://localhost:3000/api'
  }
})
```

#### For Vue.js:
In `main.js`:

```javascript
import Vue from 'vue'
import App from './App.vue'
import store from './store'

new Vue({
  store,
  async created() {
    // Initialize app state
    await this.$store.dispatch('initializeApp')
  },
  render: h => h(App)
}).$mount('#app')
```

### Step 4: Add Notifications Component

In your root layout (`app.vue` or `App.vue`):

```vue
<template>
  <div id="app">
    <!-- Your app content -->
    <router-view />
    
    <!-- Add notifications component -->
    <NotificationsComponent />
  </div>
</template>

<script>
import NotificationsComponent from '~/examples/NotificationsExample.vue'

export default {
  components: {
    NotificationsComponent
  }
}
</script>
```

### Step 5: Use in Your Components

#### Example: Product Page

```vue
<template>
  <div>
    <div v-for="product in products" :key="product.id">
      <h3>{{ product.name }}</h3>
      <p>${{ product.price }}</p>
      <button @click="addToCart(product)">Add to Cart</button>
      <button @click="addToWishlist(product)">♥</button>
    </div>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  computed: {
    ...mapGetters('products', ['allProducts'])
  },
  
  methods: {
    ...mapActions('cart', { addToCart: 'addToCart' }),
    ...mapActions('wishlist', { addToWishlist: 'addToWishlist' })
  },
  
  async mounted() {
    await this.$store.dispatch('products/fetchProducts')
  }
}
</script>
```

---

## 📋 Common Tasks Cheatsheet

### Authentication

```javascript
// Login
await this.$store.dispatch('auth/login', {
  email: 'user@example.com',
  password: 'password123'
})

// Logout
await this.$store.dispatch('auth/logout')

// Check if logged in
const isLoggedIn = this.$store.getters['auth/isAuthenticated']

// Get current user
const user = this.$store.getters['auth/currentUser']
```

### Products

```javascript
// Fetch all products
await this.$store.dispatch('products/fetchProducts')

// Search products
await this.$store.dispatch('products/searchProducts', 'laptop')

// Filter by category
await this.$store.dispatch('products/updateFilter', {
  key: 'category',
  value: categoryId
})

// Get products
const products = this.$store.getters['products/allProducts']
```

### Shopping Cart

```javascript
// Add to cart
await this.$store.dispatch('cart/addToCart', {
  product: productObject,
  quantity: 2
})

// Remove from cart
await this.$store.dispatch('cart/removeFromCart', productId)

// Update quantity
await this.$store.dispatch('cart/updateQuantity', {
  productId: productId,
  quantity: 3
})

// Get cart info
const cartItems = this.$store.getters['cart/cartItems']
const itemCount = this.$store.getters['cart/itemCount']
const total = this.$store.getters['cart/total']
```

### Wishlist

```javascript
// Add to wishlist
await this.$store.dispatch('wishlist/addToWishlist', productObject)

// Toggle wishlist
await this.$store.dispatch('wishlist/toggleWishlist', productObject)

// Move to cart
await this.$store.dispatch('wishlist/moveToCart', productId)

// Check if in wishlist
const isInWishlist = this.$store.getters['wishlist/isInWishlist'](productId)
```

### Orders

```javascript
// Create order
const order = await this.$store.dispatch('orders/createOrder', {
  shippingAddress: {
    street: '123 Main St',
    city: 'New York',
    zip: '10001'
  },
  paymentMethod: 'credit_card'
})

// Fetch order history
await this.$store.dispatch('orders/fetchOrders')

// Get orders
const orders = this.$store.getters['orders/allOrders']
const recentOrders = this.$store.getters['orders/recentOrders']
```

### Notifications

```javascript
// Success notification
this.$store.dispatch('notifications/success', 'Operation successful!')

// Error notification
this.$store.dispatch('notifications/error', 'Something went wrong')

// Warning
this.$store.dispatch('notifications/warning', 'Please check your input')

// Info
this.$store.dispatch('notifications/info', 'New feature available')

// With action button
this.$store.dispatch('notifications/notifyWithAction', {
  message: 'Item added to cart',
  type: 'success',
  actionText: 'View Cart',
  actionHandler: () => this.$router.push('/cart')
})
```

---

## 🛡️ Protecting Routes

### In Nuxt.js

Add middleware to pages:

```vue
<script>
export default {
  middleware: 'auth' // Requires authentication
}
</script>
```

Or for admin pages:

```vue
<script>
export default {
  middleware: 'admin' // Requires admin role
}
</script>
```

### In Vue Router

In your router configuration:

```javascript
import store from './store'

router.beforeEach((to, from, next) => {
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth)
  const isAuthenticated = store.getters['auth/isAuthenticated']
  
  if (requiresAuth && !isAuthenticated) {
    next('/login')
  } else {
    next()
  }
})
```

---

## 🎨 Navbar Cart/Wishlist Counter Example

```vue
<template>
  <nav>
    <nuxt-link to="/">Home</nuxt-link>
    <nuxt-link to="/products">Products</nuxt-link>
    
    <!-- Cart with badge -->
    <nuxt-link to="/cart">
      Cart
      <span v-if="cartItemCount > 0" class="badge">
        {{ cartItemCount }}
      </span>
    </nuxt-link>
    
    <!-- Wishlist with badge -->
    <nuxt-link to="/wishlist">
      Wishlist
      <span v-if="wishlistItemCount > 0" class="badge">
        {{ wishlistItemCount }}
      </span>
    </nuxt-link>
    
    <!-- User menu -->
    <div v-if="isAuthenticated">
      <span>{{ fullName }}</span>
      <button @click="logout">Logout</button>
    </div>
    <nuxt-link v-else to="/login">Login</nuxt-link>
  </nav>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  computed: {
    ...mapGetters('auth', ['isAuthenticated', 'fullName']),
    ...mapGetters('cart', { cartItemCount: 'itemCount' }),
    ...mapGetters('wishlist', { wishlistItemCount: 'itemCount' })
  },
  
  methods: {
    ...mapActions('auth', ['logout'])
  }
}
</script>

<style scoped>
.badge {
  display: inline-block;
  padding: 2px 6px;
  background: #dc3545;
  color: white;
  border-radius: 10px;
  font-size: 12px;
  margin-left: 4px;
}
</style>
```

---

## 🔧 Customization Tips

### Change Tax Rate

In `store/modules/cart.js`, find the `tax` getter:

```javascript
// Current: 10%
tax: (state, getters) => {
  return getters.subtotal * 0.10
}

// Change to 8%
tax: (state, getters) => {
  return getters.subtotal * 0.08
}
```

### Change Shipping Calculation

```javascript
// Current: Free shipping over $100
shipping: (state, getters) => {
  if (getters.subtotal > 100) return 0
  return getters.isEmpty ? 0 : 10
}

// Change to: Free shipping over $50, $15 otherwise
shipping: (state, getters) => {
  if (getters.subtotal > 50) return 0
  return getters.isEmpty ? 0 : 15
}
```

### Add More Filters

In `store/modules/products.js`, add to filters state:

```javascript
filters: {
  category: null,
  priceRange: { min: 0, max: 10000 },
  brands: [],
  rating: 0,
  inStock: false,
  onSale: false,
  // Add new filters
  color: null,
  size: null,
  newArrivals: false
}
```

Then add filtering logic in `filteredProducts` getter.

---

## 📦 Mock API Server (For Testing)

Create `server/mockApi.js`:

```javascript
const express = require('express')
const app = express()

app.use(express.json())

// Mock products
app.get('/api/products', (req, res) => {
  res.json({
    products: [
      {
        id: 1,
        name: 'Product 1',
        price: 99.99,
        image: 'https://via.placeholder.com/300',
        stock: 10,
        rating: 4.5
      }
    ],
    pagination: {
      total: 1,
      totalPages: 1,
      currentPage: 1
    }
  })
})

// Mock login
app.post('/api/auth/login', (req, res) => {
  res.json({
    user: {
      id: 1,
      email: req.body.email,
      firstName: 'John',
      lastName: 'Doe',
      role: 'user'
    },
    token: 'mock-jwt-token'
  })
})

app.listen(3000, () => {
  console.log('Mock API running on http://localhost:3000')
})
```

Run with: `node server/mockApi.js`

---

## ✅ Checklist Before Production

- [ ] Update API_URL in environment variables
- [ ] Set up proper backend authentication
- [ ] Configure CORS on backend
- [ ] Implement real payment gateway
- [ ] Add error logging (e.g., Sentry)
- [ ] Optimize images and assets
- [ ] Add loading skeletons
- [ ] Test on mobile devices
- [ ] Add analytics tracking
- [ ] Set up SSL certificate
- [ ] Configure rate limiting
- [ ] Add input validation
- [ ] Implement CSRF protection
- [ ] Test checkout flow end-to-end

---

## 🆘 Need Help?

Common issues and solutions:

**Q: Store is undefined**  
A: Make sure store is imported in main.js/app.vue

**Q: Actions not working**  
A: Check module namespacing - use `'moduleName/actionName'`

**Q: State not persisting**  
A: Verify localStorage is enabled and `process.client` is used

**Q: API calls failing**  
A: Check CORS settings and API_URL configuration

---

## 📚 Next Steps

1. ✅ Customize the store modules for your needs
2. ✅ Implement your backend API endpoints
3. ✅ Style the example components
4. ✅ Add payment integration
5. ✅ Deploy to production

**You're ready to build an amazing e-commerce store! 🎉**
