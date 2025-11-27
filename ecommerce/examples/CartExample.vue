<template>
  <div class="cart-page">
    <h2>Shopping Cart</h2>
    
    <!-- Empty Cart State -->
    <div v-if="isEmpty" class="empty-cart">
      <p>Your cart is empty</p>
      <nuxt-link to="/products" class="btn-primary">
        Continue Shopping
      </nuxt-link>
    </div>
    
    <!-- Cart Items -->
    <div v-else class="cart-content">
      <div class="cart-items">
        <div
          v-for="item in cartItems"
          :key="item.product.id"
          class="cart-item"
        >
          <img :src="item.product.image" :alt="item.product.name" />
          
          <div class="item-details">
            <h3>{{ item.product.name }}</h3>
            <p class="price">
              ${{ item.product.salePrice || item.product.price }}
            </p>
            
            <!-- Quantity Controls -->
            <div class="quantity-controls">
              <button @click="decrement(item.product.id)">-</button>
              <input
                type="number"
                :value="item.quantity"
                @change="updateQty(item.product.id, $event.target.value)"
                min="1"
                :max="item.product.stock"
              />
              <button @click="increment(item.product.id)">+</button>
            </div>
            
            <!-- Item Subtotal -->
            <p class="item-total">
              Subtotal: ${{ (item.product.salePrice || item.product.price) * item.quantity }}
            </p>
          </div>
          
          <!-- Remove Button -->
          <button
            @click="removeItem(item.product.id)"
            class="btn-remove"
          >
            ✕
          </button>
        </div>
      </div>
      
      <!-- Cart Summary -->
      <div class="cart-summary">
        <h3>Order Summary</h3>
        
        <div class="summary-row">
          <span>Items ({{ itemCount }}):</span>
          <span>${{ subtotal.toFixed(2) }}</span>
        </div>
        
        <div class="summary-row">
          <span>Shipping:</span>
          <span>{{ shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2) }}</span>
        </div>
        
        <div class="summary-row">
          <span>Tax:</span>
          <span>${{ tax.toFixed(2) }}</span>
        </div>
        
        <div v-if="discount > 0" class="summary-row discount">
          <span>Discount:</span>
          <span>-${{ discount.toFixed(2) }}</span>
        </div>
        
        <div class="summary-row total">
          <span>Total:</span>
          <span>${{ total.toFixed(2) }}</span>
        </div>
        
        <button @click="proceedToCheckout" class="btn-primary">
          Proceed to Checkout
        </button>
        
        <button @click="clearCart" class="btn-secondary">
          Clear Cart
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'

export default {
  name: 'CartPage',
  
  computed: {
    // Map getters from cart module
    ...mapGetters('cart', [
      'cartItems',
      'itemCount',
      'isEmpty',
      'subtotal',
      'tax',
      'shipping',
      'discount',
      'total'
    ])
  },
  
  methods: {
    // Map actions from cart module
    ...mapActions('cart', {
      removeItem: 'removeFromCart',
      updateQty: 'updateQuantity',
      increment: 'incrementQuantity',
      decrement: 'decrementQuantity',
      clearCart: 'clearCart',
      validateCart: 'validateCart'
    }),
    
    async proceedToCheckout() {
      try {
        // Validate cart before checkout
        await this.validateCart()
        
        // Navigate to checkout
        this.$router.push('/checkout')
      } catch (error) {
        console.error('Validation failed:', error)
      }
    }
  },
  
  mounted() {
    // Validate cart items on mount
    this.validateCart()
  }
}
</script>

<style scoped>
.cart-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

h2 {
  margin-bottom: 24px;
}

.empty-cart {
  text-align: center;
  padding: 60px 20px;
}

.empty-cart p {
  font-size: 18px;
  margin-bottom: 20px;
  color: #666;
}

.cart-content {
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 24px;
}

.cart-items {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.cart-item {
  display: flex;
  gap: 16px;
  padding: 16px;
  background: white;
  border: 1px solid #ddd;
  border-radius: 8px;
  position: relative;
}

.cart-item img {
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 4px;
}

.item-details {
  flex: 1;
}

.item-details h3 {
  margin-bottom: 8px;
}

.price {
  font-size: 18px;
  font-weight: bold;
  color: #007bff;
  margin-bottom: 12px;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.quantity-controls button {
  width: 32px;
  height: 32px;
  background: #f8f9fa;
  border: 1px solid #ddd;
  border-radius: 4px;
  cursor: pointer;
}

.quantity-controls input {
  width: 60px;
  padding: 6px;
  text-align: center;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.item-total {
  font-weight: bold;
  margin-top: 8px;
}

.btn-remove {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 32px;
  height: 32px;
  background: #dc3545;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 18px;
}

.cart-summary {
  padding: 24px;
  background: #f8f9fa;
  border-radius: 8px;
  height: fit-content;
}

.cart-summary h3 {
  margin-bottom: 20px;
}

.summary-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
}

.summary-row.total {
  font-size: 20px;
  font-weight: bold;
  padding-top: 12px;
  border-top: 2px solid #ddd;
  margin-top: 12px;
}

.summary-row.discount {
  color: #28a745;
}

.btn-primary {
  width: 100%;
  padding: 14px;
  margin-top: 20px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
}

.btn-secondary {
  width: 100%;
  padding: 10px;
  margin-top: 10px;
  background: #6c757d;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

@media (max-width: 768px) {
  .cart-content {
    grid-template-columns: 1fr;
  }
}
</style>
