<script setup>
const categories = [
  {
    name: "Scarves",
    image:
      "https://images.unsplash.com/photo-1601937760000-fbdf14678a17?q=80&w=2070&auto=format&fit=crop",
    link: "/category/scarf",
  },
  {
    name: "Bags",
    image:
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=2035&auto=format&fit=crop",
    link: "/category/bags",
  },
  {
    name: "Apparel",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop",
    link: "/category/apparel",
  },
];
</script>

<template>
  <section class="category-section">
    <div class="container">
      <div class="section-header">
        <h2 class="section-title">Shop by Category</h2>
        <p class="section-subtitle">Explore our curated collections</p>
      </div>

      <div class="category-grid">
        <NuxtLink
          v-for="category in categories"
          :key="category.name"
          :to="category.link"
          class="category-card"
        >
          <div class="category-image">
            <img :src="category.image" :alt="category.name" />
            <div class="category-overlay"></div>
          </div>
          <h3 class="category-name">{{ category.name }}</h3>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.category-section {
  padding: 7rem 0 6rem;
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
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 300;
  letter-spacing: 0.05em;
  color: #2c2c2c;
  margin-bottom: 1rem;
}

.section-subtitle {
  font-size: 1.1rem;
  font-weight: 300;
  color: #666;
  letter-spacing: 0.02em;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
}

.category-card {
  position: relative;
  aspect-ratio: 4/5;
  overflow: hidden;
  border-radius: 4px;
  text-decoration: none;
  display: block;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.category-card:hover {
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.12);
  transform: translateY(-5px);
}

.category-image {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

.category-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.7s cubic-bezier(0.4, 0, 0.2, 1);
}

.category-card:hover .category-image img {
  transform: scale(1.08);
}

.category-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0) 0%,
    rgba(0, 0, 0, 0.3) 100%
  );
  transition: background 0.4s ease;
}

.category-card:hover .category-overlay {
  background: linear-gradient(
    180deg,
    rgba(0, 0, 0, 0.1) 0%,
    rgba(0, 0, 0, 0.4) 100%
  );
}

.category-name {
  position: absolute;
  bottom: 2rem;
  left: 2rem;
  right: 2rem;
  font-size: 2rem;
  font-weight: 300;
  letter-spacing: 0.1em;
  color: white;
  text-transform: uppercase;
  text-shadow: 0 2px 15px rgba(0, 0, 0, 0.5);
  z-index: 10;
  transition: all 0.4s ease;
}

.category-card:hover .category-name {
  transform: translateY(-5px);
  letter-spacing: 0.15em;
}

/* Responsive */
@media (max-width: 768px) {
  .category-section {
    padding: 4rem 0 3rem;
  }

  .container {
    padding: 0 1rem;
  }

  .category-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .category-card {
    aspect-ratio: 3/4;
  }

  .category-name {
    font-size: 1.5rem;
    bottom: 1.5rem;
    left: 1.5rem;
  }

  .section-header {
    margin-bottom: 2.5rem;
  }
}
</style>
