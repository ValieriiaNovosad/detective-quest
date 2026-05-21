# Detective Quest

Текстовий детективний квест із розгалуженим сюжетом — Vue-застосунок без бекенду.
Прогрес зберігається у `localStorage` через Pinia.

> Екзаменаційний проєкт для курсу ЗКН.

## Технологічний стек

- **Vue 3** + **Vite** + **TypeScript**
- **Nuxt UI 4.6.1** (без самого Nuxt — підключений як Vite/Vue плагін)
- **Tailwind CSS 4**
- **Pinia** + `pinia-plugin-persistedstate` — стан + автозбереження у `localStorage`
- **Vue Router** — потрібен для `<RouterLink>` Nuxt UI
- Іконки — `lucide` (через `@iconify/json`, який ставить Nuxt UI)

## Як запустити локально

```bash
npm install
npm run dev
```

Відкрити <http://localhost:5173>.

Продакшн-збірка:

```bash
npm run build
npm run preview
```

## Структура проєкту

```
src/
├── assets/css/main.css        # tailwind + nuxt ui
├── components/
│   ├── AppHeader.vue          # шапка: theme toggle, History, Inventory, Restart
│   ├── SceneView.vue          # сцена + кнопки вибору
│   ├── EndingCard.vue         # фінальна картка кінцівки
│   ├── HistoryDrawer.vue      # UDrawer: журнал прийнятих рішень
│   └── InventoryPanel.vue     # UDrawer: знайдені підказки + флаги
├── composables/
│   ├── useStory.ts            # доступ до story.json + валідація посилань
│   └── useChoiceGuard.ts      # перевірка requires (item / flag)
├── data/story.json            # сюжет (22 сцени, 4 кінцівки)
├── pages/HomeView.vue         # головна сторінка
├── router/index.ts            # vue-router
├── stores/quest.ts            # Pinia store: currentSceneId, history, inventory, flags
├── types/story.ts             # типи Scene/Choice/Effect + ITEM_META / FLAG_META
├── App.vue
└── main.ts
```

## Як працює сюжет

`src/data/story.json` — статичний файл із вузлами сюжету. Кожна сцена має `id`, `text`, масив `choices`. Кожен вибір може:

- посилатися на наступну сцену (`nextId`),
- вимагати наявність предмета чи флага (`requires`) — тоді кнопка показується недоступною з пояснювальним тултіпом,
- додавати предмет або флаг до стану (`effect.addItem`, `effect.addFlag`).

```json
{
  "id": "scene_01",
  "title": "Кабінет лорда",
  "text": "Ви входите в кімнату. На підлозі — зламана ваза...",
  "choices": [
    { "label": "Оглянути зламану вазу", "nextId": "scene_02a" },
    { "label": "Підійти до вікна", "nextId": "scene_02b" }
  ]
}
```

Кінцівки позначаються полем `isEnding`: `good`, `bad`, `neutral`, `mystery`.
Колір та іконка фінальної картки підбираються автоматично.

## Стан і збереження

Pinia store `useQuestStore` тримає:

- `currentSceneId` — поточна сцена;
- `history` — масив прийнятих рішень `{ sceneId, choiceLabel, toSceneId, at }`;
- `inventory: ItemId[]` — зібрані підказки;
- `flags: FlagId[]` — досягнуті прапорці;
- `endingId` — id кінцівки (якщо досягнута).

Стан автоматично пишеться у `localStorage` під ключем `detective-quest:state`
завдяки `pinia-plugin-persistedstate`. Кнопка **Restart** очищує стан.

## Здача екзамену

Що показати в відео (≈1-2 хв):

1. Запустити `npm run dev`, відкрити браузер.
2. Пройти 3-4 сцени, продемонструвати:
   - перехід між сценами,
   - збереження прогресу (перезавантажити сторінку — стан зберігається),
   - відкриття **Inventory** і **History**,
   - переключення теми (sun/moon),
   - досягнення однієї з кінцівок,
   - кнопку **Play again** / **Restart**.
3. Показати структуру проєкту в IDE: `stores/quest.ts`, `data/story.json`, `components/`.

Не забути:

- посилання на GitHub-репозиторій,
- відео з прикладом роботи.

## Розширення сюжету

Щоб додати нову сцену, відредагуйте `src/data/story.json`:

```jsonc
{
  "id": "scene_new",
  "title": "Назва",
  "text": "Опис сцени...",
  "choices": [
    {
      "label": "Зробити щось",
      "nextId": "scene_xx",
      "requires": { "item": "key" },
      "effect": { "addFlag": "talkedToButler" }
    }
  ]
}
```

Якщо посилання `nextId` веде на неіснуючу сцену, у dev-консолі з'явиться попередження від `useStory.ts`.

Додати новий тип предмета чи флага — `src/types/story.ts`
(розширити `ItemId` / `FlagId` і додати запис у `ITEM_META` / `FLAG_META`).
