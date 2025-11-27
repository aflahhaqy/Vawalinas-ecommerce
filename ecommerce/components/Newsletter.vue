<script setup>
import { ref } from "vue";

const email = ref("");

const subscribe = () => {
  if (email.value) {
    alert(`Thank you for subscribing with ${email.value}`);
    email.value = "";
  }
};
</script>

<template>
  <section class="newsletter">
    <div class="container">
      <div class="newsletter-content">
        <div class="newsletter-text">
          <h2 class="newsletter-title">Join Our Exclusive Circle</h2>
          <p class="newsletter-subtitle">
            Be the first to know about new arrivals, exclusive offers, and
            styling tips
          </p>
        </div>
        <form @submit.prevent="subscribe" class="newsletter-form">
          <input
            v-model="email"
            type="email"
            placeholder="Enter your email"
            class="newsletter-input"
            required
          />
          <button type="submit" class="newsletter-btn">Subscribe</button>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.newsletter {
  padding: 5rem 0;
  background: linear-gradient(135deg, #f5f1e8 0%, #ede8dd 100%);
}

.container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 0 2rem;
}

.newsletter-content {
  text-align: center;
}

.newsletter-text {
  margin-bottom: 2.5rem;
}

.newsletter-title {
  font-size: clamp(1.8rem, 3vw, 2.5rem);
  font-weight: 300;
  letter-spacing: 0.05em;
  color: #2c2c2c;
  margin-bottom: 1rem;
}

.newsletter-subtitle {
  font-size: 1rem;
  font-weight: 300;
  color: #666;
  letter-spacing: 0.02em;
  max-width: 600px;
  margin: 0 auto;
}

.newsletter-form {
  display: flex;
  max-width: 500px;
  margin: 0 auto;
  gap: 1rem;
}

.newsletter-input {
  flex: 1;
  padding: 1rem 1.5rem;
  border: 1px solid #d8d8d8;
  border-radius: 2px;
  font-size: 0.95rem;
  background: white;
  transition: all 0.3s ease;
}

.newsletter-input:focus {
  outline: none;
  border-color: #d4af37;
  box-shadow: 0 2px 10px rgba(212, 175, 55, 0.1);
}

.newsletter-btn {
  padding: 1rem 2.5rem;
  background: #2c2c2c;
  color: white;
  border: none;
  border-radius: 2px;
  font-size: 0.9rem;
  font-weight: 400;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.4s ease;
  white-space: nowrap;
}

.newsletter-btn:hover {
  background: #d4af37;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(212, 175, 55, 0.3);
}

/* Responsive */
@media (max-width: 768px) {
  .newsletter {
    padding: 4rem 0;
  }

  .container {
    padding: 0 1rem;
  }

  .newsletter-form {
    flex-direction: column;
    gap: 0.75rem;
  }

  .newsletter-btn {
    padding: 1rem 2rem;
  }
}
</style>
