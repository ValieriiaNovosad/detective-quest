export type ItemId =
  | 'key'
  | 'letter'
  | 'photo'
  | 'knife'
  | 'medallion'

export type FlagId =
  | 'talkedToButler'
  | 'trustedMaid'
  | 'foundSecretRoom'
  | 'suspectsHeir'
  | 'inspectedWindow'
  | 'inspectedVase'
  | 'confrontedMaid'

export type EndingKind = 'good' | 'bad' | 'neutral' | 'mystery'

export interface Effect {
  addItem?: ItemId
  addFlag?: FlagId
}

export interface Requirement {
  item?: ItemId
  flag?: FlagId
}

export interface Choice {
  label: string
  nextId: string
  requires?: Requirement
  effect?: Effect
}

export interface Scene {
  id: string
  title?: string
  text: string
  choices: Choice[]
  image?: string
  isEnding?: EndingKind
  endingTitle?: string
}

export interface ItemMeta {
  id: ItemId
  label: string
  description: string
  icon?: string
}

export interface FlagMeta {
  id: FlagId
  label: string
}

export const ITEM_META: Record<ItemId, ItemMeta> = {
  key: {
    id: 'key',
    label: 'Маленький латунний ключ',
    description: 'Знайдений серед скалок вази. На борідці витиснуто літери «А.В.».',
    icon: 'i-lucide-key-round'
  },
  letter: {
    id: 'letter',
    label: 'Зім\u02bcятий лист',
    description: 'Нашвидкуруч написана записка: «Зустрінемось опівночі біля старого дуба. Не приходь сама. — М.»',
    icon: 'i-lucide-mail'
  },
  photo: {
    id: 'photo',
    label: 'Стара фотокартка',
    description: 'Лорд Едвард у молодості разом із чоловіком, разюче схожим на племінника Маркуса. На звороті: «Брату — назавжди, 1908».',
    icon: 'i-lucide-image'
  },
  knife: {
    id: 'knife',
    label: 'Кухонний ніж',
    description: 'Лезо нещодавно витерте. На рукояті ініціали «М.В.» та слабкий слід крові.',
    icon: 'i-lucide-utensils-crossed'
  },
  medallion: {
    id: 'medallion',
    label: 'Срібний медальйон',
    description: 'Усередині — портрет молодої жінки. На внутрішньому боці викарбувано: «Адель — від мами».',
    icon: 'i-lucide-gem'
  }
}

export const FLAG_META: Record<FlagId, FlagMeta> = {
  talkedToButler: { id: 'talkedToButler', label: 'Розмова з дворецьким' },
  trustedMaid: { id: 'trustedMaid', label: 'Довіра до покоївки' },
  foundSecretRoom: { id: 'foundSecretRoom', label: 'Знайдено таємну кімнату' },
  suspectsHeir: { id: 'suspectsHeir', label: 'Підозра впала на спадкоємця' },
  inspectedWindow: { id: 'inspectedWindow', label: 'Оглянуто вікно' },
  inspectedVase: { id: 'inspectedVase', label: 'Оглянуто вазу' },
  confrontedMaid: { id: 'confrontedMaid', label: 'Допит покоївки' }
}
