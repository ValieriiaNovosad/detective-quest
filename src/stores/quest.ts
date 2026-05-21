import { defineStore } from 'pinia'
import type { Choice, FlagId, ItemId } from '@/types/story'
import { getScene, startSceneId } from '@/composables/useStory'

export interface HistoryEntry {
  sceneId: string
  choiceLabel: string
  toSceneId: string
  at: number
}

interface QuestState {
  currentSceneId: string
  history: HistoryEntry[]
  inventory: ItemId[]
  flags: FlagId[]
  startedAt: number
  endingId: string | null
}

const STORAGE_KEY = 'detective-quest:state'

function initialState(): QuestState {
  return {
    currentSceneId: startSceneId,
    history: [],
    inventory: [],
    flags: [],
    startedAt: Date.now(),
    endingId: null
  }
}

export const useQuestStore = defineStore('quest', {
  state: (): QuestState => initialState(),

  getters: {
    currentScene: state => getScene(state.currentSceneId),
    hasItem: state => (id: ItemId) => state.inventory.includes(id),
    hasFlag: state => (id: FlagId) => state.flags.includes(id),
    isEnding: state => Boolean(getScene(state.currentSceneId)?.isEnding),
    sceneCount: state => state.history.length
  },

  actions: {
    choose(choice: Choice) {
      const currentId = this.currentSceneId
      const target = getScene(choice.nextId)
      if (!target) {
        console.warn(`[quest] missing scene "${choice.nextId}"`)
        return
      }

      if (choice.effect?.addItem && !this.inventory.includes(choice.effect.addItem)) {
        this.inventory.push(choice.effect.addItem)
      }
      if (choice.effect?.addFlag && !this.flags.includes(choice.effect.addFlag)) {
        this.flags.push(choice.effect.addFlag)
      }

      this.history.push({
        sceneId: currentId,
        choiceLabel: choice.label,
        toSceneId: choice.nextId,
        at: Date.now()
      })

      this.currentSceneId = choice.nextId

      if (target.isEnding) {
        this.endingId = target.id
      }
    },

    reset() {
      const fresh = initialState()
      this.currentSceneId = fresh.currentSceneId
      this.history = fresh.history
      this.inventory = fresh.inventory
      this.flags = fresh.flags
      this.startedAt = fresh.startedAt
      this.endingId = null
    },

    goTo(sceneId: string) {
      if (!getScene(sceneId)) return
      this.currentSceneId = sceneId
    }
  },

  persist: {
    key: STORAGE_KEY,
    storage: typeof window !== 'undefined' ? window.localStorage : undefined
  }
})
