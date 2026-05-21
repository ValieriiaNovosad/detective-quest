import storyData from '@/data/story.json'
import type { Scene } from '@/types/story'

interface StoryFile {
  startId: string
  scenes: Scene[]
}

const story = storyData as StoryFile

const sceneMap = new Map<string, Scene>(story.scenes.map(s => [s.id, s]))

if (import.meta.env.DEV) {
  for (const scene of story.scenes) {
    for (const choice of scene.choices) {
      if (!sceneMap.has(choice.nextId)) {
        console.warn(
          `[useStory] scene "${scene.id}" → choice "${choice.label}" references unknown scene "${choice.nextId}"`
        )
      }
    }
  }
  if (!sceneMap.has(story.startId)) {
    console.warn(`[useStory] startId "${story.startId}" not found in scenes`)
  }
}

export const startSceneId = story.startId

export function getScene(id: string): Scene | undefined {
  return sceneMap.get(id)
}

export function getAllScenes(): Scene[] {
  return story.scenes
}

export function useStory() {
  return {
    startSceneId,
    getScene,
    getAllScenes
  }
}
