# Complete Vuex E-Commerce State Management Architecture

A production-ready, scalable Vuex store architecture for full-featured e-commerce applications. Compatible with both **Nuxt.js** and regular **Vue.js** projects.

## 📋 Table of Contents

- [Architecture Overview](#architecture-overview)
- [Folder Structure](#folder-structure)
- [Features](#features)
- [Installation & Setup](#installation--setup)
- [Store Modules](#store-modules)
- [Usage Examples](#usage-examples)
- [API Integration](#api-integration)
- [Middleware](#middleware)
- [Best Practices](#best-practices)

---

## 🏗️ Architecture Overview

This Vuex store architecture follows these principles:

- **Modular Design**: Each feature (auth, cart, products, etc.) is a separate namespaced module
- **Persistence**: Critical state (auth, cart, wishlist) is automatically saved to localStorage
- **Type Safety**: Clean naming conventions and structured state management
- **API Integration**: Built-in Axios service with interceptors for auth and error handling
- **Loading/Error States**: Every async operation has proper loading and error management
- **Notifications**: Global notification system for user feedback
- **SSR Compatible**: Works with Nuxt.js server-side rendering

---

## 📁 Folder Structure

```
ecommerce/
├── store/
│   ├── index.js                    # Root store configuration
│   ├── modules/
│   │   ├── auth.js                 # Authentication & user management
│   │   ├── products.js             # Product listing, filtering, search
│   │   ├── cart.js                 # Shopping cart management
│   │   ├── wishlist.js             # Wishlist management
│   │   ├── orders.js               # Order creation & history
│   │   └── notifications.js        # Global notifications/toasts
│   └── plugins/
│       └── persistedState.js       # localStorage persistence plugin
├── services/
│   └── api.js                      # Axios configuration & API endpoints
├── middleware/
│   ├── auth.js                     # Authentication middleware
│   ├── admin.js                    # Admin-only middleware
│   └── guest.js                    # Guest-only middleware
└── examples/
    ├── LoginExample.vue            # Login component example
    ├── ProductsExample.vue         # Products listing example
    ├── CartExample.vue             # Shopping cart example
    └── NotificationsExample.vue    # Notifications component
```

---

## ✨ Features

### Auth Module
- ✅ Login/Register/Logout
- ✅ JWT token management
- ✅ User profile management
- ✅ Role-based permissions
- ✅ Password reset flow
- ✅ Persistent authentication
- ✅ Token refresh

### Products Module
- ✅ Product listing with pagination
- ✅ Category filtering
- ✅ Price range filtering
- ✅ Brand filtering
- ✅ Rating filtering
- ✅ Multiple sort options
- ✅ Search functionality
- ✅ Featured/Best sellers

### Cart Module
- ✅ Add/Remove items
- ✅ Quantity management
- ✅ Automatic calculations (subtotal, tax, shipping)
- ✅ Stock validation
- ✅ Persistent cart
- ✅ Backend sync for authenticated users
- ✅ Discount/Sale price support

### Wishlist Module
- ✅ Add/Remove items
- ✅ Toggle wishlist
- ✅ Move to cart
- ✅ Persistent wishlist
- ✅ Backend sync

### Orders Module
- ✅ Order creation
- ✅ Order history
- ✅ Order tracking
- ✅ Status management
- ✅ Payment status tracking
- ✅ Order cancellation

### Notifications Module
- ✅ Toast notifications
- ✅ Multiple types (success, error, warning, info)
- ✅ Auto-dismiss with custom duration
- ✅ Action buttons
- ✅ Dismissible notifications
- ✅ Global error handling

---

## 🚀 Installation & Setup

### 1. Install Dependencies

```bash
npm install vuex axios
```

### 2. For Nuxt.js Projects

The store is automatically loaded by Nuxt. Just ensure your `nuxt.config.js` has:

```javascript
export default {
  // ... other config
  modules: [
    '@nuxtjs/axios',
  ],
  
  axios: {
    baseURL: process.env.API_URL || 'http://localhost:3000/api'
  },
  
  router: {
    middleware: ['auth'] // Apply globally or per-route
  }
}
```

### 3. For Regular Vue.js Projects

In your `main.js`:

```javascript
import Vue from 'vue'
import App from './App.vue'
import store from './store'

new Vue({
  store,
  render: h => h(App),
  
  async created() {
    // Initialize app
    await this.$store.dispatch('initializeApp')
  }
}).$mount('#app')
```

### 4. Environment Variables

Create `.env` file:

```env
API_URL=https://api.yourstore.com
```

---

## 📦 Store Modules

### Auth Module (`store/modules/auth.js`)

**State:**
```javascript
{
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null,
  role: null,
  permissions: []
}
```

**Key Getters:**
- `currentUser` - Current user object
- `isAuthenticated` - Boolean authentication status
- `userRole` - User role (admin, user, etc.)
- `isAdmin` - Check if user is admin
- `fullName` - User's full name
- `hasPermission(permission)` - Check specific permission

**Key Actions:**
- `login({ email, password })` - Authenticate user
- `register(userData)` - Register new user
- `logout()` - Logout and clear state
- `updateProfile(userData)` - Update user profile
- `forgotPassword(email)` - Request password reset
- `resetPassword({ token, password })` - Reset password

---

### Products Module (`store/modules/products.js`)

**State:**
```javascript
{
  products: [],
  product: null,
  categories: [],
  filters: {
    category: null,
    priceRange: { min: 0, max: 10000 },
    brands: [],
    rating: 0,
    inStock: false,
    onSale: false
  },
  sortBy: 'newest',
  searchQuery: '',
  currentPage: 1,
  totalPages: 1
}
```

**Key Getters:**
- `allProducts` - All loaded products
- `filteredProducts` - Products after filtering
- `paginatedProducts` - Current page products
- `allCategories` - Product categories
- `availableBrands` - Available brand list
- `activeFiltersCount` - Number of active filters

**Key Actions:**
- `fetchProducts(params)` - Load products
- `fetchProduct(id)` - Load single product
- `fetchCategories()` - Load categories
- `searchProducts(query)` - Search products
- `updateFilter({ key, value })` - Update filter
- `updateSort(sortBy)` - Change sort order
- `resetFilters()` - Clear all filters

---

### Cart Module (`store/modules/cart.js`)

**State:**
```javascript
{
  items: [],
  loading: false,
  error: null
}
```

**Key Getters:**
- `cartItems` - All cart items
- `itemCount` - Total items count
- `isEmpty` - Check if cart is empty
- `subtotal` - Cart subtotal
- `tax` - Tax amount
- `shipping` - Shipping cost
- `total` - Grand total
- `isInCart(productId)` - Check if product in cart

**Key Actions:**
- `addToCart({ product, quantity, variant })` - Add item
- `removeFromCart(productId)` - Remove item
- `updateQuantity({ productId, quantity })` - Update quantity
- `incrementQuantity(productId)` - Increase by 1
- `decrementQuantity(productId)` - Decrease by 1
- `clearCart()` - Empty cart
- `validateCart()` - Validate stock/prices

---

### Wishlist Module (`store/modules/wishlist.js`)

**State:**
```javascript
{
  items: [],
  loading: false,
  error: null
}
```

**Key Getters:**
- `wishlistItems` - All wishlist items
- `itemCount` - Number of items
- `isInWishlist(productId)` - Check if in wishlist

**Key Actions:**
- `addToWishlist(product)` - Add to wishlist
- `removeFromWishlist(productId)` - Remove from wishlist
- `toggleWishlist(product)` - Toggle item
- `moveToCart(productId)` - Move item to cart
- `clearWishlist()` - Clear all items

---

### Orders Module (`store/modules/orders.js`)

**State:**
```javascript
{
  orders: [],
  currentOrder: null,
  loading: false,
  error: null,
  statusFilter: null
}
```

**Key Getters:**
- `allOrders` - All orders
- `recentOrders` - Last 5 orders
- `pendingOrders` - Orders pending processing
- `totalSpent` - Total amount spent

**Key Actions:**
- `createOrder(orderData)` - Create new order
- `fetchOrders(params)` - Load order history
- `fetchOrder(orderId)` - Load single order
- `cancelOrder(orderId)` - Cancel order
- `trackOrder(orderId)` - Get tracking info

---

### Notifications Module (`store/modules/notifications.js`)

**State:**
```javascript
{
  notifications: [],
  maxNotifications: 5
}
```

**Key Actions:**
- `addNotification({ type, message, duration })` - Add notification
- `success(message)` - Success notification
- `error(message)` - Error notification
- `warning(message)` - Warning notification
- `info(message)` - Info notification
- `dismissNotification(id)` - Dismiss notification

---

## 💡 Usage Examples

### Using in Components

#### Option 1: Using `mapState`, `mapGetters`, `mapActions`

```vue
<template>
  <div>
    <p>Welcome, {{ fullName }}</p>
    <p>Cart: {{ itemCount }} items</p>
    <button @click="logout">Logout</button>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  computed: {
    ...mapGetters('auth', ['fullName']),
    ...mapGetters('cart', ['itemCount'])
  },
  
  methods: {
    ...mapActions('auth', ['logout'])
  }
}
</script>
```

#### Option 2: Direct Access

```vue
<script>
export default {
  computed: {
    user() {
      return this.$store.getters['auth/currentUser']
    }
  },
  
  methods: {
    async addToCart(product) {
      await this.$store.dispatch('cart/addToCart', {
        product,
        quantity: 1
      })
    }
  }
}
</script>
```

### Using in Pages (Nuxt.js)

```vue
<script>
export default {
  middleware: ['auth'], // Protect this page
  
  async asyncData({ store }) {
    // Fetch data on server-side
    await store.dispatch('products/fetchProducts')
    
    return {
      products: store.getters['products/allProducts']
    }
  },
  
  async fetch() {
    // Or use fetch for client-side
    await this.$store.dispatch('products/fetchFeaturedProducts')
  }
}
</script>
```

---

## 🔌 API Integration

The API service (`services/api.js`) provides organized endpoint methods:

```javascript
import api from '@/services/api'

// Auth
await api.auth.login({ email, password })
await api.auth.register(userData)

// Products
const products = await api.products.getAll({ page: 1, limit: 12 })
const product = await api.products.getById(productId)
const results = await api.products.search('laptop')

// Cart
await api.cart.add({ productId, quantity })
await api.cart.update(itemId, quantity)

// Orders
await api.orders.create(orderData)
const orders = await api.orders.getAll()
```

### Custom API Calls

```javascript
import { api } from '@/services/api'

// Direct axios usage
const response = await api.get('/custom-endpoint')
const data = await api.post('/custom-endpoint', payload)
```

---

## 🛡️ Middleware

### Auth Middleware

Protects routes requiring authentication:

```vue
<script>
export default {
  middleware: 'auth' // User must be logged in
}
</script>
```

### Admin Middleware

Restricts to admin users only:

```vue
<script>
export default {
  middleware: 'admin' // User must be admin
}
</script>
```

### Guest Middleware

Only for non-authenticated users:

```vue
<script>
export default {
  middleware: 'guest' // Login/Register pages
}
</script>
```

---

## 🎯 Best Practices

### 1. Always Use Namespaced Modules

```javascript
// ✅ Good
this.$store.dispatch('cart/addToCart', product)

// ❌ Bad
this.$store.dispatch('addToCart', product)
```

### 2. Handle Loading States

```vue
<template>
  <div>
    <div v-if="loading">Loading...</div>
    <div v-else-if="error">{{ error }}</div>
    <div v-else>{{ data }}</div>
  </div>
</template>

<script>
import { mapState } from 'vuex'

export default {
  computed: {
    ...mapState('products', ['loading', 'error'])
  }
}
</script>
```

### 3. Validate Before Checkout

```javascript
async checkout() {
  try {
    // Validate cart items
    await this.$store.dispatch('cart/validateCart')
    
    // Create order
    const order = await this.$store.dispatch('orders/createOrder', orderData)
    
    // Navigate to success page
    this.$router.push(`/order-success/${order.id}`)
  } catch (error) {
    console.error('Checkout failed:', error)
  }
}
```

### 4. Use Notifications for Feedback

```javascript
// Success
this.$store.dispatch('notifications/success', 'Item added to cart!')

// Error
this.$store.dispatch('notifications/error', 'Failed to process payment')

// With action
this.$store.dispatch('notifications/notifyWithAction', {
  message: 'Product added to cart',
  actionText: 'View Cart',
  actionHandler: () => this.$router.push('/cart')
})
```

### 5. Persist Important Data

The plugin automatically persists:
- Auth token and user data
- Cart items
- Wishlist items

For custom persistence:

```javascript
// In your component
watch: {
  myData: {
    handler(newValue) {
      localStorage.setItem('myData', JSON.stringify(newValue))
    },
    deep: true
  }
}
```

---

## 🔧 Advanced Configuration

### Custom Axios Interceptors

Modify `services/api.js`:

```javascript
api.interceptors.request.use(
  (config) => {
    // Add custom headers
    config.headers['X-Custom-Header'] = 'value'
    return config
  }
)
```

### Custom Persistence

Modify `store/plugins/persistedState.js` to add more modules or use cookies:

```javascript
// Use cookies instead of localStorage
import Cookies from 'js-cookie'

Cookies.set('auth_token', token, { expires: 7 })
```

---

## 📝 Example Scenarios

### Scenario 1: User Login Flow

```javascript
// 1. User submits login form
await this.$store.dispatch('auth/login', { email, password })

// 2. Token is saved to localStorage (automatic)
// 3. User data is stored in state
// 4. Cart and wishlist are synced from backend
// 5. Success notification is shown
// 6. User is redirected to home page
```

### Scenario 2: Adding Product to Cart

```javascript
// 1. User clicks "Add to Cart"
await this.$store.dispatch('cart/addToCart', {
  product,
  quantity: 1,
  variant: { size: 'M', color: 'Blue' }
})

// 2. Cart state is updated
// 3. Cart is saved to localStorage
// 4. If authenticated, cart syncs with backend
// 5. Success notification appears
// 6. Cart count updates in navbar
```

### Scenario 3: Checkout Process

```javascript
// 1. Validate cart
await this.$store.dispatch('cart/validateCart')

// 2. Create order
const order = await this.$store.dispatch('orders/createOrder', {
  shippingAddress: { ... },
  paymentMethod: 'credit_card'
})

// 3. Cart is automatically cleared
// 4. Order confirmation notification
// 5. Redirect to order success page
```

---

## 🐛 Troubleshooting

### Issue: State not persisting

**Solution:** Ensure you're using `process.client` checks:

```javascript
if (process.client) {
  localStorage.setItem('key', value)
}
```

### Issue: 401 Unauthorized errors

**Solution:** Check token expiry and implement refresh:

```javascript
await this.$store.dispatch('auth/refreshToken')
```

### Issue: Cart not syncing

**Solution:** Verify user is authenticated:

```javascript
if (this.$store.getters['auth/isAuthenticated']) {
  await this.$store.dispatch('cart/syncCart')
}
```

---

## 📚 Additional Resources

- [Vuex Documentation](https://vuex.vuejs.org/)
- [Nuxt.js Store](https://nuxtjs.org/docs/directory-structure/store)
- [Axios Documentation](https://axios-http.com/)

---

## 🤝 Contributing

This is a complete, production-ready template. Customize it based on your needs:

1. Add more modules (reviews, coupons, etc.)
2. Implement WebSocket for real-time updates
3. Add TypeScript types
4. Integrate payment gateways
5. Add analytics tracking

---

## 📄 License

MIT License - feel free to use in your projects!

---

**Happy Coding! 🚀**
