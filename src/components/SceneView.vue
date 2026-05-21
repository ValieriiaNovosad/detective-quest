<script setup lang="ts">
import { computed } from 'vue'
import { useQuestStore } from '@/stores/quest'
import { useChoiceGuard } from '@/composables/useChoiceGuard'
import type { Choice } from '@/types/story'
import EndingCard from '@/components/EndingCard.vue'

const store = useQuestStore()
const guard = useChoiceGuard(store)

const scene = computed(() => store.currentScene)

function take(choice: Choice) {
  if (!guard.canTake(choice)) return
  store.choose(choice)
  if (typeof window !== 'undefined') {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}
</script>

<template>
  <div v-if="!scene" class="text-center text-muted py-12">
    <UIcon name="i-lucide-file-question" class="text-3xl mb-2" />
    <p>Scene not found.</p>
    <UButton class="mt-4" color="primary" @click="store.reset()">
      Restart
    </UButton>
  </div>

  <template v-else>
    <EndingCard v-if="scene.isEnding" :scene="scene" />

    <UCard
      v-else
      :ui="{ root: 'overflow-hidden' }"
      class="shadow-lg"
    >
      <template #header>
        <div class="flex items-center gap-2 text-sm text-muted">
          <UIcon name="i-lucide-map-pin" />
          <span>{{ scene.title ?? 'Scene' }}</span>
          <span class="ml-auto text-xs">#{{ scene.id }}</span>
        </div>
      </template>

      <p class="scene-text text-default">{{ scene.text }}</p>

      <template #footer>
        <div class="flex flex-col gap-2">
          <template v-for="(choice, idx) in scene.choices" :key="idx">
            <UTooltip
              v-if="!guard.canTake(choice)"
              :text="guard.explain(choice).reason ?? 'Locked'"
              :delay-duration="100"
            >
              <UButton
                block
                variant="soft"
                color="neutral"
                disabled
                trailing-icon="i-lucide-lock"
                class="justify-between"
              >
                {{ choice.label }}
              </UButton>
            </UTooltip>

            <UButton
              v-else
              block
              variant="outline"
              color="primary"
              trailing-icon="i-lucide-arrow-right"
              class="justify-between"
              @click="take(choice)"
            >
              {{ choice.label }}
            </UButton>
          </template>
        </div>
      </template>
    </UCard>
  </template>
</template>
