<script setup lang="ts">
import { computed } from 'vue'
import { useQuestStore } from '@/stores/quest'
import { ITEM_META, FLAG_META } from '@/types/story'

defineProps<{ open: boolean }>()
defineEmits<{ 'update:open': [value: boolean] }>()

const store = useQuestStore()

const items = computed(() => store.inventory.map(id => ITEM_META[id]))
const flags = computed(() => store.flags.map(id => FLAG_META[id]))
</script>

<template>
  <UDrawer
    :open="open"
    direction="right"
    title="Evidence & clues"
    description="Items collected and conclusions drawn so far."
    :handle="false"
    :ui="{
      content: 'w-full max-w-md ml-auto h-full',
      body: 'overflow-y-auto'
    }"
    @update:open="(v: boolean) => $emit('update:open', v)"
  >
    <template #body>
      <section class="pb-6">
        <h2 class="text-xs font-semibold uppercase tracking-wider text-muted mb-2 px-1">
          Inventory
        </h2>

        <div v-if="!items.length" class="text-sm text-muted px-1 py-2">
          The detective’s pockets are empty.
        </div>

        <ul v-else class="space-y-2">
          <li
            v-for="item in items"
            :key="item.id"
            class="p-3 rounded-lg bg-elevated/60 border border-default flex gap-3"
          >
            <UIcon
              v-if="item.icon"
              :name="item.icon"
              class="text-primary text-xl shrink-0 mt-0.5"
            />
            <div>
              <div class="font-medium text-default">{{ item.label }}</div>
              <p class="text-sm text-muted mt-0.5">{{ item.description }}</p>
            </div>
          </li>
        </ul>
      </section>

      <section>
        <h2 class="text-xs font-semibold uppercase tracking-wider text-muted mb-2 px-1">
          Conclusions
        </h2>

        <div v-if="!flags.length" class="text-sm text-muted px-1 py-2">
          No conclusions yet.
        </div>

        <div v-else class="flex flex-wrap gap-2 px-1">
          <UBadge
            v-for="flag in flags"
            :key="flag.id"
            color="primary"
            variant="subtle"
            size="lg"
          >
            {{ flag.label }}
          </UBadge>
        </div>
      </section>
    </template>
  </UDrawer>
</template>
