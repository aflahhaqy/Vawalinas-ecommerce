<script setup></script>

<template>
  <section class="campaign-banner">
    <div class="banner-content">
      <div class="banner-image">
        <img
          src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop"
          alt="Summer Collection"
        />
        <div class="banner-overlay"></div>
      </div>
      <div class="banner-text">
        <span class="banner-label">Limited Edition</span>
        <h2 class="banner-title">Summer Collection 2025</h2>
        <p class="banner-description">
          Discover our exclusive pieces designed for elegance
        </p>
        <NuxtLink to="/collection/summer-2025" class="banner-cta"
          >Explore Collection</NuxtLink
        >
      </div>
    </div>
  </section>
</template>

<style scoped>
.campaign-banner {
  position: relative;
  width: 100%;
  height: 70vh;
  min-height: 500px;
  overflow: hidden;
  margin: 6rem 0;
}

.banner-content {
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.banner-image {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.banner-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
}

.banner-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    135deg,
    rgba(44, 44, 44, 0.6) 0%,
    rgba(44, 44, 44, 0.3) 100%
  );
}

.banner-text {
  position: relative;
  z-index: 10;
  text-align: center;
  color: white;
  max-width: 600px;
  padding: 2rem;
}

.banner-label {
  display: inline-block;
  font-size: 0.85rem;
  font-weight: 400;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #d4af37;
  margin-bottom: 1rem;
  border: 1px solid #d4af37;
  padding: 0.5rem 1.5rem;
  border-radius: 2px;
}

.banner-title {
  font-size: clamp(2rem, 4vw, 3.5rem);
  font-weight: 300;
  letter-spacing: 0.05em;
  margin-bottom: 1rem;
  line-height: 1.2;
  text-shadow: 0 2px 20px rgba(0, 0, 0, 0.4);
}

.banner-description {
  font-size: 1.1rem;
  font-weight: 300;
  letter-spacing: 0.02em;
  margin-bottom: 2rem;
  opacity: 0.95;
  text-shadow: 0 1px 10px rgba(0, 0, 0, 0.3);
}

.banner-cta {
  display: inline-block;
  padding: 1rem 3rem;
  background: white;
  color: #2c2c2c;
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 400;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  border-radius: 2px;
  transition: all 0.4s ease;
}

.banner-cta:hover {
  background: #d4af37;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(212, 175, 55, 0.4);
}

/* Responsive */
@media (max-width: 768px) {
  .campaign-banner {
    height: 60vh;
    min-height: 400px;
    margin: 4rem 0;
  }

  .banner-text {
    padding: 1.5rem;
  }

  .banner-label {
    font-size: 0.75rem;
    padding: 0.4rem 1.2rem;
  }

  .banner-description {
    font-size: 1rem;
    margin-bottom: 1.5rem;
  }

  .banner-cta {
    padding: 0.9rem 2.5rem;
    font-size: 0.85rem;
  }
}
</style>
