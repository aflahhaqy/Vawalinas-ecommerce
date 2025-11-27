<script setup>
import { ref } from "vue";

const { data: products } = await useFetch("/api/data");
const bestSellers = ref(products.value?.slice(8, 16) || []);

const formatPrice = (price, currency) => {
  const numPrice = Number(price);
  return `${currency} ${numPrice.toLocaleString("id-ID")}`;
};

const truncateText = (text, length) => {
  if (!text) return "";
  if (text.length <= length) return text;
  return text.substring(0, length) + "...";
};
</script>

<template>
  <section class="best-sellers">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Best Sellers</h2>
        <p class="section-subtitle">Our most-loved pieces</p>
      </div>

      <div class="products-grid">
        <a
          v-for="product in bestSellers"
          :key="product.productId"
          :href="product.url"
          target="_blank"
          class="product-card"
        >
          <div class="product-image">
            <img :src="product.image" :alt="product.name" />
            <div class="product-badge">Best Seller</div>
            <div class="product-overlay">
              <button class="add-to-cart-btn">Add to Cart</button>
            </div>
          </div>
          <div class="product-info">
            <h3 class="product-name">{{ truncateText(product.name, 45) }}</h3>
            <p class="product-price">
              {{ formatPrice(product.price, product.currency) }}
            </p>
          </div>
        </a>
      </div>
    </div>
  </section>
</template>

<style scoped>
.best-sellers {
  padding: 6rem 0;
  background: #fafaf8;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-title {
  font-size: clamp(1.8rem, 3vw, 2.5rem);
  font-weight: 300;
  letter-spacing: 0.05em;
  color: #2c2c2c;
  margin-bottom: 0.5rem;
}

.section-subtitle {
  font-size: 1rem;
  font-weight: 300;
  color: #666;
  letter-spacing: 0.02em;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 2.5rem;
}

.product-card {
  text-decoration: none;
  display: block;
  transition: transform 0.3s ease;
}

.product-card:hover {
  transform: translateY(-5px);
}

.product-image {
  position: relative;
  aspect-ratio: 3/4;
  overflow: hidden;
  border-radius: 4px;
  background: #f8f8f8;
  margin-bottom: 1rem;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.product-card:hover .product-image img {
  transform: scale(1.05);
}

.product-badge {
  position: absolute;
  top: 1rem;
  left: 1rem;
  background: #d4af37;
  color: white;
  padding: 0.4rem 1rem;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  border-radius: 2px;
  z-index: 5;
}

.product-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.product-card:hover .product-overlay {
  opacity: 1;
}

.add-to-cart-btn {
  padding: 0.8rem 2rem;
  background: white;
  color: #2c2c2c;
  border: none;
  border-radius: 2px;
  font-size: 0.85rem;
  font-weight: 400;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.3s ease;
  transform: translateY(10px);
}

.product-card:hover .add-to-cart-btn {
  transform: translateY(0);
}

.add-to-cart-btn:hover {
  background: #d4af37;
  color: white;
}

.product-info {
  padding: 0 0.5rem;
}

.product-name {
  font-size: 0.95rem;
  font-weight: 400;
  color: #2c2c2c;
  margin-bottom: 0.5rem;
  line-height: 1.4;
  letter-spacing: 0.02em;
}

.product-price {
  font-size: 1rem;
  font-weight: 500;
  color: #d4af37;
  letter-spacing: 0.02em;
}

/* Responsive */
@media (max-width: 768px) {
  .best-sellers {
    padding: 4rem 0;
  }

  .container {
    padding: 0 1rem;
  }

  .section-header {
    margin-bottom: 2.5rem;
  }

  .products-grid {
    grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
    gap: 1.5rem;
  }

  .product-badge {
    font-size: 0.7rem;
    padding: 0.3rem 0.8rem;
    top: 0.75rem;
    left: 0.75rem;
  }
}
</style>
