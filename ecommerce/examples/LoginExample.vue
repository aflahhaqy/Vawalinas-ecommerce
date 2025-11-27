<template>
  <div class="login-page">
    <div class="login-container">
      <h2>Login</h2>
      
      <!-- Error Message -->
      <div v-if="error" class="error-message">
        {{ error }}
      </div>
      
      <!-- Login Form -->
      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="email">Email</label>
          <input
            id="email"
            v-model="credentials.email"
            type="email"
            placeholder="Enter your email"
            required
          />
        </div>
        
        <div class="form-group">
          <label for="password">Password</label>
          <input
            id="password"
            v-model="credentials.password"
            type="password"
            placeholder="Enter your password"
            required
          />
        </div>
        
        <button type="submit" :disabled="loading" class="btn-primary">
          {{ loading ? 'Logging in...' : 'Login' }}
        </button>
      </form>
      
      <!-- Additional Links -->
      <div class="links">
        <nuxt-link to="/register">Don't have an account? Register</nuxt-link>
        <nuxt-link to="/forgot-password">Forgot Password?</nuxt-link>
      </div>
      
      <!-- User Info (after login) -->
      <div v-if="isAuthenticated" class="user-info">
        <p>Welcome, {{ fullName }}!</p>
        <p>Role: {{ userRole }}</p>
        <button @click="handleLogout" class="btn-secondary">Logout</button>
      </div>
    </div>
  </div>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex'

export default {
  name: 'LoginPage',
  
  data() {
    return {
      credentials: {
        email: '',
        password: ''
      }
    }
  },
  
  computed: {
    // Map state from auth module
    ...mapState('auth', ['loading', 'error']),
    
    // Map getters from auth module
    ...mapGetters('auth', [
      'isAuthenticated',
      'currentUser',
      'fullName',
      'userRole'
    ])
  },
  
  methods: {
    // Map actions from auth module
    ...mapActions('auth', ['login', 'logout']),
    
    async handleLogin() {
      try {
        await this.login(this.credentials)
        
        // Redirect to home or dashboard
        this.$router.push('/')
      } catch (error) {
        console.error('Login failed:', error)
      }
    },
    
    async handleLogout() {
      await this.logout()
      this.$router.push('/login')
    }
  }
}
</script>

<style scoped>
.login-page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
}

.login-container {
  width: 100%;
  max-width: 400px;
  padding: 40px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

h2 {
  margin-bottom: 24px;
  text-align: center;
}

.form-group {
  margin-bottom: 20px;
}

label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
}

input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

.btn-primary {
  width: 100%;
  padding: 12px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
}

.btn-primary:hover {
  background: #0056b3;
}

.btn-primary:disabled {
  background: #ccc;
  cursor: not-allowed;
}

.error-message {
  padding: 12px;
  margin-bottom: 20px;
  background: #f8d7da;
  color: #721c24;
  border-radius: 4px;
}

.links {
  margin-top: 20px;
  text-align: center;
}

.links a {
  display: block;
  margin-top: 8px;
  color: #007bff;
  text-decoration: none;
}

.user-info {
  margin-top: 20px;
  padding: 20px;
  background: #f8f9fa;
  border-radius: 4px;
}

.btn-secondary {
  margin-top: 10px;
  padding: 8px 16px;
  background: #6c757d;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}
</style>
