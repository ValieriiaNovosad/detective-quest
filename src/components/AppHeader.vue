<script setup lang="ts">
import { ref, computed } from 'vue'
import { useColorMode } from '@vueuse/core'
import { useQuestStore } from '@/stores/quest'
import HistoryDrawer from '@/components/HistoryDrawer.vue'
import InventoryPanel from '@/components/InventoryPanel.vue'

const store = useQuestStore()

const colorMode = useColorMode({
  emitAuto: true,
  attribute: 'class',
  modes: { light: '', dark: 'dark' }
})

const isDark = computed({
  get: () => colorMode.value === 'dark',
  set: (v: boolean) => (colorMode.value = v ? 'dark' : 'light')
})

const historyOpen = ref(false)
const inventoryOpen = ref(false)
const confirmOpen = ref(false)

function confirmReset() {
  store.reset()
  confirmOpen.value = false
}
</script>

<template>
  <header class="border-b border-default bg-elevated/40 backdrop-blur">
    <div class="max-w-3xl mx-auto px-4 py-3 flex items-center gap-3">
      <UIcon name="i-lucide-search" class="text-primary text-xl" />
      <h1 class="text-lg sm:text-xl font-semibold tracking-tight">Detective Quest</h1>

      <UBadge
        v-if="store.endingId"
        color="success"
        variant="subtle"
        size="sm"
        class="ml-2"
      >
        Case closed
      </UBadge>

      <div class="ml-auto flex items-center gap-1.5">
        <UButton
          icon="i-lucide-backpack"
          variant="ghost"
          color="neutral"
          size="sm"
          aria-label="Inventory"
          @click="inventoryOpen = true"
        >
          <span class="hidden sm:inline">Inventory</span>
          <UBadge
            v-if="store.inventory.length"
            color="primary"
            variant="solid"
            size="sm"
          >
            {{ store.inventory.length }}
          </UBadge>
        </UButton>

        <UButton
          icon="i-lucide-scroll-text"
          variant="ghost"
          color="neutral"
          size="sm"
          aria-label="History"
          @click="historyOpen = true"
        >
          <span class="hidden sm:inline">History</span>
          <UBadge
            v-if="store.history.length"
            color="neutral"
            variant="subtle"
            size="sm"
          >
            {{ store.history.length }}
          </UBadge>
        </UButton>

        <UButton
          :icon="isDark ? 'i-lucide-sun' : 'i-lucide-moon'"
          variant="ghost"
          color="neutral"
          size="sm"
          aria-label="Toggle theme"
          @click="isDark = !isDark"
        />

        <UButton
          icon="i-lucide-rotate-ccw"
          variant="ghost"
          color="error"
          size="sm"
          aria-label="Restart"
          @click="confirmOpen = true"
        >
          <span class="hidden sm:inline">Restart</span>
        </UButton>
      </div>
    </div>

    <HistoryDrawer v-model:open="historyOpen" />
    <InventoryPanel v-model:open="inventoryOpen" />

    <UModal
      v-model:open="confirmOpen"
      title="Restart investigation?"
      description="All progress, inventory and decisions will be lost."
    >
      <template #footer>
        <div class="flex justify-end gap-2 w-full">
          <UButton variant="ghost" color="neutral" @click="confirmOpen = false">
            Cancel
          </UButton>
          <UButton color="error" icon="i-lucide-rotate-ccw" @click="confirmReset">
            Yes, restart
          </UButton>
        </div>
      </template>
    </UModal>
  </header>
</template>
