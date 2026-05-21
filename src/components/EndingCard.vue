<script setup lang="ts">
import { computed } from 'vue'
import type { Scene, EndingKind } from '@/types/story'
import { useQuestStore } from '@/stores/quest'

const props = defineProps<{ scene: Scene }>()
const store = useQuestStore()

const palette: Record<EndingKind, { color: 'success' | 'error' | 'warning' | 'neutral'; icon: string }> = {
  good: { color: 'success', icon: 'i-lucide-badge-check' },
  bad: { color: 'error', icon: 'i-lucide-skull' },
  neutral: { color: 'warning', icon: 'i-lucide-footprints' },
  mystery: { color: 'neutral', icon: 'i-lucide-help-circle' }
}

const meta = computed(() => palette[props.scene.isEnding ?? 'mystery'])

function restart() {
  store.reset()
}
</script>

<template>
  <UCard
    :ui="{
      root: 'shadow-2xl border-2',
      header: 'p-0'
    }"
    class="overflow-hidden"
  >
    <template #header>
      <UAlert
        :color="meta.color"
        :icon="meta.icon"
        :title="scene.endingTitle ?? scene.title ?? 'The end'"
        variant="soft"
        :ui="{ root: 'rounded-none border-0' }"
      />
    </template>

    <p class="scene-text text-default">{{ scene.text }}</p>

    <template #footer>
      <div class="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center justify-between">
        <div class="text-xs text-muted">
          Прийнято рішень: <span class="font-medium text-default">{{ store.history.length }}</span> ·
          Зібрано підказок: <span class="font-medium text-default">{{ store.inventory.length }}</span>
        </div>
        <UButton
          color="primary"
          icon="i-lucide-rotate-ccw"
          size="lg"
          @click="restart"
        >
          Play again
        </UButton>
      </div>
    </template>
  </UCard>
</template>
