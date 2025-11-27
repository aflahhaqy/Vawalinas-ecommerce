<script setup>
import { ref, onMounted, onUnmounted } from "vue";

const isScrolled = ref(false);
const isMobileMenuOpen = ref(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50;
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
});

onUnmounted(() => {
  window.removeEventListener("scroll", handleScroll);
});

const categories = ["Scarf", "Bags", "Apparel", "Accessories", "New Arrivals"];
</script>

<template>
  <nav :class="['navbar', { 'navbar-scrolled': isScrolled }]">
    <div class="navbar-container">
      <!-- Logo -->
      <div class="navbar-logo">
        <NuxtLink to="/">
          <span class="logo-text">Vawalinas</span>
        </NuxtLink>
      </div>

      <!-- Desktop Menu -->
      <div class="navbar-menu">
        <NuxtLink
          v-for="category in categories"
          :key="category"
          :to="`/category/${category.toLowerCase().replace(' ', '-')}`"
          class="navbar-link"
        >
          {{ category }}
        </NuxtLink>
      </div>

      <!-- Search Bar -->
      <div class="navbar-search">
        <input type="text" placeholder="Search..." class="search-input" />
        <svg
          class="search-icon"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <path d="m21 21-4.35-4.35"></path>
        </svg>
      </div>

      <!-- Icons -->
      <div class="navbar-icons">
        <button class="icon-btn" aria-label="Wishlist">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
          >
            <path
              d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
            ></path>
          </svg>
        </button>
        <button class="icon-btn" aria-label="Account">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
            <circle cx="12" cy="7" r="4"></circle>
          </svg>
        </button>
        <button class="icon-btn cart-btn" aria-label="Cart">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.5"
          >
            <circle cx="9" cy="21" r="1"></circle>
            <circle cx="20" cy="21" r="1"></circle>
            <path
              d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"
            ></path>
          </svg>
          <span class="cart-count">0</span>
        </button>
        <button
          class="mobile-menu-btn"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          aria-label="Menu"
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <line x1="3" y1="12" x2="21" y2="12"></line>
            <line x1="3" y1="6" x2="21" y2="6"></line>
            <line x1="3" y1="18" x2="21" y2="18"></line>
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div :class="['mobile-menu', { 'mobile-menu-open': isMobileMenuOpen }]">
      <NuxtLink
        v-for="category in categories"
        :key="category"
        :to="`/category/${category.toLowerCase().replace(' ', '-')}`"
        class="mobile-link"
        @click="isMobileMenuOpen = false"
      >
        {{ category }}
      </NuxtLink>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  background: rgba(255, 255, 255, 0);
  backdrop-filter: blur(0px);
}

.navbar-scrolled {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.04);
}

.navbar-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 1.5rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2rem;
}

.navbar-logo {
  flex-shrink: 0;
}

.logo-text {
  font-size: 1.5rem;
  font-weight: 300;
  letter-spacing: 0.3em;
  color: #2c2c2c;
  transition: color 0.3s ease;
}

.logo-text:hover {
  color: #d4af37;
}

.navbar-menu {
  display: flex;
  gap: 2.5rem;
  flex: 1;
  justify-content: center;
}

.navbar-link {
  font-size: 0.9rem;
  font-weight: 400;
  letter-spacing: 0.05em;
  color: #4a4a4a;
  text-decoration: none;
  transition: all 0.3s ease;
  position: relative;
  text-transform: uppercase;
}

.navbar-link::after {
  content: "";
  position: absolute;
  bottom: -5px;
  left: 0;
  width: 0;
  height: 1px;
  background: #d4af37;
  transition: width 0.3s ease;
}

.navbar-link:hover {
  color: #2c2c2c;
}

.navbar-link:hover::after {
  width: 100%;
}

.navbar-search {
  position: relative;
  max-width: 200px;
}

.search-input {
  width: 100%;
  padding: 0.6rem 2.5rem 0.6rem 1rem;
  border: 1px solid #e8e8e8;
  border-radius: 25px;
  font-size: 0.85rem;
  background: rgba(255, 255, 255, 0.9);
  transition: all 0.3s ease;
}

.search-input:focus {
  outline: none;
  border-color: #d4af37;
  background: #fff;
  box-shadow: 0 2px 10px rgba(212, 175, 55, 0.1);
}

.search-icon {
  position: absolute;
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
  color: #999;
  pointer-events: none;
}

.navbar-icons {
  display: flex;
  gap: 1.5rem;
  align-items: center;
}

.icon-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: #4a4a4a;
  transition: all 0.3s ease;
  position: relative;
  padding: 0.5rem;
}

.icon-btn:hover {
  color: #d4af37;
  transform: translateY(-2px);
}

.cart-btn {
  position: relative;
}

.cart-count {
  position: absolute;
  top: 0;
  right: 0;
  background: #d4af37;
  color: white;
  font-size: 0.65rem;
  font-weight: 600;
  padding: 0.15rem 0.4rem;
  border-radius: 10px;
  min-width: 18px;
  text-align: center;
}

.mobile-menu-btn {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  color: #4a4a4a;
  padding: 0.5rem;
}

.mobile-menu {
  display: none;
  flex-direction: column;
  background: rgba(255, 255, 255, 0.98);
  backdrop-filter: blur(10px);
  padding: 0;
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.mobile-menu-open {
  max-height: 400px;
  padding: 1rem 2rem 2rem;
}

.mobile-link {
  padding: 1rem 0;
  font-size: 1rem;
  letter-spacing: 0.05em;
  color: #4a4a4a;
  text-decoration: none;
  text-transform: uppercase;
  border-bottom: 1px solid #f0f0f0;
  transition: color 0.3s ease;
}

.mobile-link:hover {
  color: #d4af37;
}

/* Responsive */
@media (max-width: 1024px) {
  .navbar-menu {
    display: none;
  }

  .navbar-search {
    display: none;
  }

  .mobile-menu-btn {
    display: block;
  }

  .mobile-menu {
    display: flex;
  }

  .navbar-container {
    padding: 1.25rem 1.5rem;
  }
}

@media (max-width: 640px) {
  .navbar-container {
    padding: 1rem;
  }

  .navbar-icons {
    gap: 1rem;
  }

  .logo-text {
    font-size: 1.25rem;
  }
}
</style>
