<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import AppHeader from './components/layout/AppHeader.vue'
import AppFooter from './components/layout/AppFooter.vue'
import ToastContainer from './components/ui/ToastContainer.vue'
import AnimatedBackground from './components/ui/AnimatedBackground.vue'
import { useAuthStore } from './stores/auth'
import { useThemeStore } from './stores/theme'
import { config } from './config/env'

const authStore = useAuthStore()
const themeStore = useThemeStore()

// Debug: Log config values on app start
declare global {
  interface Window {
    appConfig: typeof config
  }
}

window.appConfig = config
// App Config Debug removed

// Raw ENV vars debug removed

onMounted(async () => {
  try {
    // URLパラメータをチェックして強制リセット
    const urlParams = new URLSearchParams(window.location.search)
    if (urlParams.get('reset') === 'true') {
      await authStore.forceSignOut()
      // URLからresetパラメータを削除
      urlParams.delete('reset')
      const newUrl = window.location.pathname + (urlParams.toString() ? '?' + urlParams.toString() : '')
      window.history.replaceState({}, '', newUrl)
    }
    
    await authStore.initialize()
    themeStore.initialize()
  } catch (error) {
    console.error('App.vue: Initialization error:', error)
  }
})
</script>

<template>
  <div class="min-h-screen flex flex-col transition-colors duration-200 relative bg-gray-50 dark:bg-gray-900">
    <!-- アニメーション背景 -->
    <AnimatedBackground />
    
    <AppHeader class="relative z-20" />
    
    <main class="flex-1 relative z-20">
      <RouterView />
    </main>
    
    <AppFooter class="relative z-20" />
    
    <ToastContainer />
  </div>
</template>
