<script setup>
import { ref } from "vue";

const { data: products } = await useFetch("/api/data");
const newArrivals = ref(products.value?.slice(0, 8) || []);
const scrollContainer = ref(null);

const formatPrice = (price, currency) => {
  const numPrice = Number(price);
  return `${currency} ${numPrice.toLocaleString("id-ID")}`;
};

const truncateText = (text, length) => {
  if (!text) return "";
  if (text.length <= length) return text;
  return text.substring(0, length) + "...";
};

const scroll = (direction) => {
  if (scrollContainer.value) {
    const scrollAmount = 400;
    scrollContainer.value.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  }
};
</script>

<template>
  <section class="product-carousel">
    <div class="container">
      <div class="section-header">
        <div>
          <h2 class="section-title">New Arrivals</h2>
          <p class="section-subtitle">Discover our latest collection</p>
        </div>
        <div class="carousel-controls">
          <button
            @click="scroll('left')"
            class="control-btn"
            aria-label="Previous"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
          <button
            @click="scroll('right')"
            class="control-btn"
            aria-label="Next"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        </div>
      </div>

      <div class="carousel-wrapper">
        <div ref="scrollContainer" class="carousel-track">
          <a
            v-for="product in newArrivals"
            :key="product.productId"
            :href="product.url"
            target="_blank"
            class="product-card"
          >
            <div class="product-image">
              <img :src="product.image" :alt="product.name" />
              <div class="product-overlay">
                <button class="quick-view-btn">Quick View</button>
              </div>
            </div>
            <div class="product-info">
              <h3 class="product-name">{{ truncateText(product.name, 50) }}</h3>
              <p class="product-price">
                {{ formatPrice(product.price, product.currency) }}
              </p>
            </div>
          </a>
        </div>
      </div>

      <div class="view-all">
        <NuxtLink to="/new-arrivals" class="view-all-btn">
          View All New Arrivals
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.product-carousel {
  padding: 6rem 0;
  background: white;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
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

.carousel-controls {
  display: flex;
  gap: 1rem;
}

.control-btn {
  width: 50px;
  height: 50px;
  border: 1px solid #e8e8e8;
  background: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  color: #666;
}

.control-btn:hover {
  border-color: #d4af37;
  color: #d4af37;
  transform: scale(1.05);
}

.carousel-wrapper {
  position: relative;
  overflow: hidden;
  margin: 0 -1rem;
}

.carousel-track {
  display: flex;
  gap: 2rem;
  overflow-x: auto;
  scroll-behavior: smooth;
  padding: 1rem;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.carousel-track::-webkit-scrollbar {
  display: none;
}

.product-card {
  flex: 0 0 calc(25% - 1.5rem);
  min-width: 280px;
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

.quick-view-btn {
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

.product-card:hover .quick-view-btn {
  transform: translateY(0);
}

.quick-view-btn:hover {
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

.view-all {
  text-align: center;
  margin-top: 3rem;
}

.view-all-btn {
  display: inline-block;
  padding: 1rem 3rem;
  border: 1px solid #2c2c2c;
  color: #2c2c2c;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 400;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  border-radius: 2px;
  transition: all 0.4s ease;
}

.view-all-btn:hover {
  background: #2c2c2c;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(44, 44, 44, 0.2);
}

/* Responsive */
@media (max-width: 1024px) {
  .product-card {
    flex: 0 0 calc(33.333% - 1.5rem);
    min-width: 250px;
  }
}

@media (max-width: 768px) {
  .product-carousel {
    padding: 4rem 0;
  }

  .container {
    padding: 0 1rem;
  }

  .section-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.5rem;
    margin-bottom: 2rem;
  }

  .carousel-controls {
    align-self: flex-end;
  }

  .product-card {
    flex: 0 0 70%;
    min-width: 220px;
  }

  .carousel-track {
    gap: 1rem;
  }

  .view-all {
    margin-top: 2rem;
  }
}
</style>
