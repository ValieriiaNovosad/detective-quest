<script setup lang="ts">
import { computed } from 'vue'
import { useQuestStore } from '@/stores/quest'
import { getScene } from '@/composables/useStory'

defineProps<{ open: boolean }>()
defineEmits<{ 'update:open': [value: boolean] }>()

const store = useQuestStore()

const entries = computed(() =>
  store.history.map((h, idx) => ({
    ...h,
    index: idx + 1,
    fromTitle: getScene(h.sceneId)?.title ?? h.sceneId,
    toTitle: getScene(h.toSceneId)?.title ?? h.toSceneId
  }))
)
</script>

<template>
  <UDrawer
    :open="open"
    direction="right"
    title="Decision log"
    description="Every choice you made in this investigation."
    :handle="false"
    :ui="{
      content: 'w-full max-w-md ml-auto h-full',
      body: 'overflow-y-auto'
    }"
    @update:open="(v: boolean) => $emit('update:open', v)"
  >
    <template #body>
      <div v-if="!entries.length" class="text-center text-muted py-12">
        <UIcon name="i-lucide-scroll" class="text-3xl mb-2" />
        <p>No decisions yet.</p>
        <p class="text-xs mt-1">Your first choice will appear here.</p>
      </div>

      <ol v-else class="space-y-3 pb-4">
        <li
          v-for="entry in entries"
          :key="entry.at"
          class="flex gap-3 p-3 rounded-lg bg-elevated/60 border border-default"
        >
          <UBadge
            color="primary"
            variant="subtle"
            class="shrink-0 mt-0.5"
          >
            {{ entry.index }}
          </UBadge>
          <div class="min-w-0 flex-1">
            <div class="text-xs text-muted flex items-center gap-1.5">
              <span class="truncate">{{ entry.fromTitle }}</span>
              <UIcon name="i-lucide-arrow-right" class="shrink-0" />
              <span class="truncate">{{ entry.toTitle }}</span>
            </div>
            <p class="text-sm mt-1 text-default">{{ entry.choiceLabel }}</p>
          </div>
        </li>
      </ol>
    </template>
  </UDrawer>
</template>
