<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue'
</script>

<template>
  <UApp>
    <div class="min-h-screen bg-default text-default flex flex-col">
      <AppHeader />
      <main class="flex-1 w-full max-w-3xl mx-auto px-4 py-6 sm:py-10">
        <RouterView />
      </main>
      <footer class="text-center text-xs text-muted py-4 border-t border-default">
        Detective Quest · Vue 3 + Nuxt UI 4 + Pinia
      </footer>
    </div>
  </UApp>
</template>
