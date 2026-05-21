<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useQuestStore } from '@/stores/quest'
import { useChoiceGuard } from '@/composables/useChoiceGuard'
import type { Choice } from '@/types/story'
import EndingCard from '@/components/EndingCard.vue'

const store = useQuestStore()
const guard = useChoiceGuard(store)

const scene = computed(() => store.currentScene)
const imageLoaded = ref(false)
const imageBroken = ref(false)

watch(
  () => scene.value?.id,
  () => {
    imageLoaded.value = false
    imageBroken.value = false
  }
)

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
      <template v-if="scene.image && !imageBroken" #header>
        <div class="relative -m-4 sm:-m-6 mb-0 sm:mb-0 overflow-hidden rounded-t-md bg-elevated">
          <div
            v-if="!imageLoaded"
            class="absolute inset-0 flex items-center justify-center bg-elevated/60"
          >
            <UIcon name="i-lucide-loader-2" class="animate-spin text-2xl text-muted" />
          </div>
          <img
            :src="scene.image"
            :alt="scene.title ?? scene.id"
            class="w-full aspect-[16/9] object-cover scene-image"
            :class="{ 'opacity-0': !imageLoaded }"
            loading="lazy"
            @load="imageLoaded = true"
            @error="imageBroken = true"
          />
          <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 sm:p-4">
            <div class="flex items-center gap-2 text-white">
              <UIcon name="i-lucide-map-pin" class="text-primary-300" />
              <span class="text-sm font-medium">{{ scene.title ?? 'Scene' }}</span>
              <span class="ml-auto text-xs opacity-60">#{{ scene.id }}</span>
            </div>
          </div>
        </div>
      </template>

      <template v-else #header>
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

<style scoped>
.scene-image {
  transition: opacity 0.4s ease;
  filter: saturate(0.85) contrast(1.05);
}
</style>
