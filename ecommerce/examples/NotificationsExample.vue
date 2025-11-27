<template>
  <div class="notifications-container">
    <transition-group name="notification" tag="div" class="notifications-list">
      <div
        v-for="notification in activeNotifications"
        :key="notification.id"
        :class="['notification', `notification-${notification.type}`]"
        @click="dismiss(notification.id)"
      >
        <!-- Icon -->
        <div class="notification-icon">
          <span v-if="notification.type === 'success'">✓</span>
          <span v-else-if="notification.type === 'error'">✕</span>
          <span v-else-if="notification.type === 'warning'">⚠</span>
          <span v-else>ℹ</span>
        </div>
        
        <!-- Content -->
        <div class="notification-content">
          <h4 v-if="notification.title">{{ notification.title }}</h4>
          <p>{{ notification.message }}</p>
          
          <!-- Action Button -->
          <button
            v-if="notification.action"
            @click.stop="handleAction(notification)"
            class="notification-action"
          >
            {{ notification.action.text }}
          </button>
        </div>
        
        <!-- Close Button -->
        <button
          v-if="notification.dismissible"
          @click.stop="dismiss(notification.id)"
          class="notification-close"
        >
          ✕
        </button>
      </div>
    </transition-group>
  </div>
</template>

<script>
import { mapGetters, mapActions } from 'vuex'

export default {
  name: 'NotificationsComponent',
  
  computed: {
    // Map getters from notifications module
    ...mapGetters('notifications', ['activeNotifications'])
  },
  
  methods: {
    // Map actions from notifications module
    ...mapActions('notifications', {
      dismiss: 'dismissNotification',
      handleAction: 'handleAction'
    })
  }
}
</script>

<style scoped>
.notifications-container {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 9999;
  max-width: 400px;
}

.notifications-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.notification {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 16px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  cursor: pointer;
  transition: all 0.3s ease;
}

.notification:hover {
  transform: translateX(-4px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
}

.notification-success {
  border-left: 4px solid #28a745;
}

.notification-error {
  border-left: 4px solid #dc3545;
}

.notification-warning {
  border-left: 4px solid #ffc107;
}

.notification-info {
  border-left: 4px solid #007bff;
}

.notification-icon {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  font-weight: bold;
  flex-shrink: 0;
}

.notification-success .notification-icon {
  background: #28a745;
  color: white;
}

.notification-error .notification-icon {
  background: #dc3545;
  color: white;
}

.notification-warning .notification-icon {
  background: #ffc107;
  color: #000;
}

.notification-info .notification-icon {
  background: #007bff;
  color: white;
}

.notification-content {
  flex: 1;
}

.notification-content h4 {
  margin: 0 0 4px 0;
  font-size: 16px;
  font-weight: 600;
}

.notification-content p {
  margin: 0;
  font-size: 14px;
  color: #666;
}

.notification-action {
  margin-top: 8px;
  padding: 6px 12px;
  background: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 13px;
  cursor: pointer;
}

.notification-close {
  width: 24px;
  height: 24px;
  background: transparent;
  border: none;
  font-size: 18px;
  color: #999;
  cursor: pointer;
  flex-shrink: 0;
}

.notification-close:hover {
  color: #333;
}

/* Animations */
.notification-enter-active,
.notification-leave-active {
  transition: all 0.3s ease;
}

.notification-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.notification-leave-to {
  opacity: 0;
  transform: translateX(100%) scale(0.8);
}

@media (max-width: 768px) {
  .notifications-container {
    left: 20px;
    right: 20px;
    max-width: none;
  }
}
</style>
