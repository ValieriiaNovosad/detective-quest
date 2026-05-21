<script setup lang="ts">
import { computed, ref, watch } from 'vue'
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

const imageLoaded = ref(false)
const imageBroken = ref(false)

watch(
  () => props.scene.id,
  () => {
    imageLoaded.value = false
    imageBroken.value = false
  }
)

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
      <div v-if="scene.image && !imageBroken" class="relative -m-px overflow-hidden">
        <div
          v-if="!imageLoaded"
          class="absolute inset-0 flex items-center justify-center bg-elevated"
        >
          <UIcon name="i-lucide-loader-2" class="animate-spin text-2xl text-muted" />
        </div>
        <img
          :src="scene.image"
          :alt="scene.endingTitle ?? scene.title ?? 'Ending'"
          class="w-full aspect-[16/10] object-cover ending-image"
          :class="{ 'opacity-0': !imageLoaded }"
          @load="imageLoaded = true"
          @error="imageBroken = true"
        />
        <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 sm:p-6">
          <div class="flex items-center gap-2 text-white/80 text-xs uppercase tracking-widest">
            <UIcon :name="meta.icon" />
            <span>The end</span>
          </div>
          <h2 class="text-white text-xl sm:text-2xl font-semibold mt-1">
            {{ scene.endingTitle ?? scene.title ?? 'The end' }}
          </h2>
        </div>
      </div>

      <UAlert
        v-else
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
          :color="meta.color === 'neutral' ? 'primary' : meta.color"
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

<style scoped>
.ending-image {
  transition: opacity 0.5s ease;
  filter: saturate(0.8) contrast(1.1);
}
</style>
