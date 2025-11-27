<script setup>
const currentYear = new Date().getFullYear();

const footerLinks = {
  shop: [
    { name: "New Arrivals", link: "/new-arrivals" },
    { name: "Scarves", link: "/category/scarf" },
    { name: "Bags", link: "/category/bags" },
    { name: "Apparel", link: "/category/apparel" },
    { name: "Accessories", link: "/category/accessories" },
  ],
  customerCare: [
    { name: "Contact Us", link: "/contact" },
    { name: "Shipping & Returns", link: "/shipping" },
    { name: "Size Guide", link: "/size-guide" },
    { name: "FAQ", link: "/faq" },
    { name: "Track Order", link: "/track-order" },
  ],
  about: [
    { name: "Our Story", link: "/about" },
    { name: "Sustainability", link: "/sustainability" },
    { name: "Careers", link: "/careers" },
    { name: "Press", link: "/press" },
  ],
};

const socialMedia = [
  { name: "Instagram", icon: "instagram", link: "#" },
  { name: "Facebook", icon: "facebook", link: "#" },
  { name: "Pinterest", icon: "pinterest", link: "#" },
  { name: "Twitter", icon: "twitter", link: "#" },
];
</script>

<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-main">
        <div class="footer-column brand-column">
          <h3 class="footer-logo">KIREI</h3>
          <p class="footer-tagline">Timeless elegance for the modern woman</p>
          <div class="social-links">
            <a
              v-for="social in socialMedia"
              :key="social.name"
              :href="social.link"
              :aria-label="social.name"
              class="social-link"
            >
              <svg
                v-if="social.icon === 'instagram'"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path
                  d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"
                ></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
              <svg
                v-else-if="social.icon === 'facebook'"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"
                ></path>
              </svg>
              <svg
                v-else-if="social.icon === 'pinterest'"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <circle cx="12" cy="12" r="10"></circle>
                <path
                  d="M8 11.5c0-2.8 2.2-5 5-5 2.8 0 5 2.2 5 5 0 2.8-2.2 5-5 5-.3 0-.6 0-.9-.1l.9-3.5"
                ></path>
              </svg>
              <svg
                v-else-if="social.icon === 'twitter'"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path
                  d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"
                ></path>
              </svg>
            </a>
          </div>
        </div>

        <div class="footer-column">
          <h4 class="footer-title">Shop</h4>
          <ul class="footer-links">
            <li v-for="link in footerLinks.shop" :key="link.name">
              <NuxtLink :to="link.link" class="footer-link">{{
                link.name
              }}</NuxtLink>
            </li>
          </ul>
        </div>

        <div class="footer-column">
          <h4 class="footer-title">Customer Care</h4>
          <ul class="footer-links">
            <li v-for="link in footerLinks.customerCare" :key="link.name">
              <NuxtLink :to="link.link" class="footer-link">{{
                link.name
              }}</NuxtLink>
            </li>
          </ul>
        </div>

        <div class="footer-column">
          <h4 class="footer-title">About</h4>
          <ul class="footer-links">
            <li v-for="link in footerLinks.about" :key="link.name">
              <NuxtLink :to="link.link" class="footer-link">{{
                link.name
              }}</NuxtLink>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <div class="payment-icons">
          <span class="payment-text">We Accept:</span>
          <div class="payment-methods">
            <span class="payment-icon">VISA</span>
            <span class="payment-icon">MC</span>
            <span class="payment-icon">AMEX</span>
            <span class="payment-icon">PayPal</span>
          </div>
        </div>
        <p class="copyright">© {{ currentYear }} Kirei. All rights reserved.</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #f5f1e8;
  padding: 5rem 0 2rem;
}

.container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

.footer-main {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 3rem;
  padding-bottom: 3rem;
  border-bottom: 1px solid #e0ddd4;
}

.footer-column {
  display: flex;
  flex-direction: column;
}

.brand-column {
  padding-right: 2rem;
}

.footer-logo {
  font-size: 1.8rem;
  font-weight: 300;
  letter-spacing: 0.3em;
  color: #2c2c2c;
  margin-bottom: 1rem;
}

.footer-tagline {
  font-size: 0.95rem;
  font-weight: 300;
  color: #666;
  letter-spacing: 0.02em;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.social-links {
  display: flex;
  gap: 1rem;
}

.social-link {
  width: 40px;
  height: 40px;
  border: 1px solid #d8d8d8;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #666;
  transition: all 0.3s ease;
}

.social-link:hover {
  border-color: #d4af37;
  color: #d4af37;
  transform: translateY(-2px);
}

.footer-title {
  font-size: 0.9rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #2c2c2c;
  margin-bottom: 1.5rem;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-links li {
  margin-bottom: 0.75rem;
}

.footer-link {
  font-size: 0.9rem;
  font-weight: 300;
  color: #666;
  text-decoration: none;
  letter-spacing: 0.02em;
  transition: color 0.3s ease;
}

.footer-link:hover {
  color: #d4af37;
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 2rem;
}

.payment-icons {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.payment-text {
  font-size: 0.85rem;
  color: #999;
  letter-spacing: 0.02em;
}

.payment-methods {
  display: flex;
  gap: 0.75rem;
}

.payment-icon {
  font-size: 0.75rem;
  font-weight: 600;
  color: #666;
  padding: 0.4rem 0.8rem;
  border: 1px solid #d8d8d8;
  border-radius: 3px;
  letter-spacing: 0.05em;
}

.copyright {
  font-size: 0.85rem;
  color: #999;
  letter-spacing: 0.02em;
}

/* Responsive */
@media (max-width: 1024px) {
  .footer-main {
    grid-template-columns: 1fr 1fr;
    gap: 2.5rem;
  }

  .brand-column {
    grid-column: 1 / -1;
    padding-right: 0;
  }
}

@media (max-width: 640px) {
  .footer {
    padding: 3rem 0 1.5rem;
  }

  .container {
    padding: 0 1rem;
  }

  .footer-main {
    grid-template-columns: 1fr;
    gap: 2rem;
    padding-bottom: 2rem;
  }

  .footer-bottom {
    flex-direction: column;
    gap: 1.5rem;
    align-items: flex-start;
  }

  .payment-icons {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
