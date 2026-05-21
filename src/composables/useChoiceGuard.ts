import type { Choice } from '@/types/story'
import type { useQuestStore } from '@/stores/quest'

type QuestStore = ReturnType<typeof useQuestStore>

export interface GuardResult {
  ok: boolean
  reason?: string
}

export function evaluateChoice(choice: Choice, store: QuestStore): GuardResult {
  const requires = choice.requires
  if (!requires) return { ok: true }

  if (requires.item && !store.hasItem(requires.item)) {
    return { ok: false, reason: 'Бракує потрібної підказки' }
  }
  if (requires.flag && !store.hasFlag(requires.flag)) {
    return { ok: false, reason: 'Цей шлях ще не відкрито' }
  }
  return { ok: true }
}

export function useChoiceGuard(store: QuestStore) {
  return {
    canTake: (choice: Choice) => evaluateChoice(choice, store).ok,
    explain: (choice: Choice) => evaluateChoice(choice, store)
  }
}
