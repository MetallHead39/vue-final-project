# Pet Adoption (`pet-adoption-fsd`)

SPA-застосунок для перегляду порід собак, фільтрації, збереження обраного та керування заявками на усиновлення. Проєкт побудовано на Vue 3, TypeScript і Pinia за архітектурою **Feature-Sliced Design (FSD)**.

- **Задеплоєна версія:** [https://vue-final-project-nu.vercel.app/](https://vue-final-project-nu.vercel.app/)
- **Репозиторій:** [https://github.com/MetallHead39/vue-final-project](https://github.com/MetallHead39/vue-final-project)

## Команда та розподіл відповідальності

| Учасник | GitHub | Зона відповідальності (слайси FSD / PR) |
| :--- | :--- | :--- |
| **Олександр Сапіга** | `@MetallHead39` | Ініціалізація FSD-каркасу (`app/`, `shared/api`, `shared/config`), Dog API репозиторій (`entities/breed/api`), Pinia persistence (`app/providers/piniaPersist.ts`), CI (`CI Quality Gate`), сторінка обраного та кнопка додавання в обране (`pages/favorites`, `features/toggle-favorite`, PR `#5`) |
| **Олександр Мостбауер** | `@SashaM0stbauer` | Спільні UI-компоненти (`shared/ui`: `AsyncStateWrapper`, `BaseBadge`, `BaseButton`, `BaseInput`, `BaseModal`, `BaseSelect`, PR `#7`) |
| **Владислав Лахман** | `@MorpexAvtobot24` | Фільтри порід і сторінка деталей породи (`features/breed-filters`, `pages/breed-details`, PR `#8`) |
| **Андрій Федчак** | `@Gweffx-arch` | Потік, форма та сторінка заявок на усиновлення (`entities/adoption`, `features/adoption-form`, `pages/adoptions`, PR `#9`) |

## Предметна область та API

- **Предметна область:** Pet Adoption (каталог порід, обрані породи, заявки на усиновлення).
- **Зовнішнє API:** [Dog API v2](https://dogapi.dog/api/v2) (`https://dogapi.dog/api/v2`) — серверні сутності порід і груп порід. HTTP-клієнт налаштовано один раз у `src/shared/api/httpClient.ts` (Axios), звернення до API інкапсульовано на рівні `src/entities/breed/api/`.

## Технологічний стек

- **Core:** Vue `^3.5.13`, TypeScript `~5.7.2`, Vite `^6.0.5`
- **Роутинг і стан:** Vue Router `^4.5.0`, Pinia `^2.3.0`
- **HTTP:** Axios `^1.7.9`
- **Форми та валідація:** VeeValidate `^4.15.0`, `@vee-validate/zod` `^4.15.0`, Zod `^3.24.1`
- **Стилі:** SCSS (`sass-embedded` `^1.83.0`)
- **Якість коду:** ESLint `^9.17.0`, `eslint-plugin-vue` `^9.32.0`, `@vue/eslint-config-typescript` `^14.1.4`, `vue-tsc` `^2.2.0`

## Локальний запуск

Потрібні **Node.js 22.22+** та `npm`.

```bash
git clone [https://github.com/MetallHead39/vue-final-project.git](https://github.com/MetallHead39/vue-final-project.git)
cd vue-final-project
npm ci
npm run dev
```

**Змінні оточення:** окремий файл `.env` не обов’язковий. У `src/shared/config/env.ts` підтримується опціональна змінна `VITE_API_BASE_URL` — якщо вона не задана, за замовчуванням використовується `https://dogapi.dog/api/v2`.

### Скрипти `package.json`

| Команда | Призначення |
| :--- | :--- |
| `npm run dev` | Локальний сервер розробки (`vite`) |
| `npm run build` | Перевірка типів і production-збірка в `dist/` (`vue-tsc -b && vite build`) |
| `npm run preview` | Локальний перегляд готової збірки (`vite preview`) |
| `npm run type-check` | Перевірка типів TypeScript (`vue-tsc --noEmit`) |
| `npm run lint` | Перевірка та автовиправлення коду ESLint (`eslint . --fix`) |

## Маршрутизація та деплой

Використовується `createWebHistory(import.meta.env.BASE_URL)` із `scrollBehavior` (`savedPosition || { top: 0 }`). Усі маршрути завантажуються динамічно (lazy-loading):

- `/` (`catalog`) — каталог порід (`meta.keepAlive: true`)
- `/breeds/:id` (`breed-details`) — детальна сторінка породи
- `/favorites` (`favorites`) — обрані породи
- `/adoptions` (`adoptions`) — прихисток та заявки на усиновлення
- `/:pathMatch(.*)*` (`not-found`) — сторінка 404

Production-версія розгортається на **Vercel**; SPA-перенаправлення `/(.*)` → `/index.html` налаштовано у файлі `vercel.json`, тому пряме відкриття та перезавантаження вкладених сторінок працюють без `404`. Усі Pull Request і `push` у `main` автоматично перевіряються GitHub Actions (`CI Quality Gate`).

## Архітектура Feature-Sliced Design

Код у `src/` організовано за шарами FSD (без шару `processes`); залежності спрямовані лише зверху вниз, а зовнішній код імпортує слайси через їхній публічний API (`index.ts`):

```text
src/
├── app/
│   ├── App.vue                      # Кореневий компонент (<Transition> + <KeepAlive>)
│   ├── providers/
│   │   ├── piniaPersist.ts          # Власний плагін persistence для Pinia
│   │   └── router.ts                # Конфігурація Vue Router, RouteMeta та beforeEach
│   └── styles/                      # Глобальні стилі, змінні та міксини SCSS
│       ├── main.scss
│       ├── _mixins.scss
│       └── _variables.scss
├── pages/
│   ├── catalog/                     # Головна сторінка каталогу порід (CatalogPage)
│   ├── breed-details/               # Детальна сторінка породи (BreedDetailsPage)
│   ├── favorites/                   # Сторінка збережених порід (FavoritesPage)
│   ├── adoptions/                   # Сторінка заявок на усиновлення (AdoptionsPage)
│   └── not-found/                   # Сторінка 404 (NotFoundPage)
├── widgets/
│   └── app-header/                  # Шапка, перемикач теми й навігація (AppHeader)
├── features/
│   ├── breed-filters/               # Пошук, фільтр за групою та сортування (BreedFilterBar)
│   ├── toggle-favorite/             # Додавання / видалення з обраного (FavoriteButton)
│   └── adoption-form/               # Форма заявки з VeeValidate + Zod (AdoptionForm)
├── entities/
│   ├── breed/                       # Сутність породи: api/, model/ (useBreedsStore), ui/
│   └── adoption/                    # Сутність заявки: model/ (useAdoptionsStore), ui/ (AdoptionCard)
├── shared/
│   ├── api/httpClient.ts            # Єдиний екземпляр Axios
│   ├── config/env.ts                # Конфігурація VITE_API_BASE_URL
│   ├── lib/                         # Спільні composables (useDebouncedRef, useTheme)
│   └── ui/                          # Базові UI-компоненти та types.ts
└── main.ts                          # Точка входу
```

## Розподіл Server State і Client State

- **Server state:** дані порід і груп порід із Dog API v2, які отримуються через `src/shared/api/httpClient.ts` і репозиторій у `src/entities/breed/api/`.
- **Client / UI state:** обрані породи (`useBreedsStore` у `src/entities/breed/model/useBreedsStore.ts`), заявки на усиновлення (`useAdoptionsStore` у `src/entities/adoption/model/useAdoptionsStore.ts`) та тема інтерфейсу (`useTheme` у `src/shared/lib/useTheme.ts`).
- **Persistence (`localStorage`):** для Pinia-сторів створено власний плагін `piniaPersistPlugin` (`src/app/providers/piniaPersist.ts`), що підтримує опції `persist.key` та `persist.paths` (ключ за замовчуванням — `pet-adoption:<storeId>`). При старті стан відновлюється через `store.$patch` (пошкоджений JSON автоматично очищується), а зміни зберігаються через `store.$subscribe`. Світла/темна тема зберігається окремо під ключем `pet-adoption:theme` (за замовчуванням `light`) і синхронізується з атрибутом `data-theme` на `document.documentElement`.

## Реалізовані розширення

1. **Валідація форм через VeeValidate + Zod** — схема та валідація полів із виведенням помилок (`role="alert"`) у `src/features/adoption-form/ui/AdoptionForm.vue`.
2. **Lazy routes** — динамічне завантаження (`() => import(...)`) усіх 5 маршрутів у `src/app/providers/router.ts` окремими бандлами.
3. **Анімації `<Transition>` / `<TransitionGroup>`** — плавні переходи між сторінками (`src/app/App.vue`), поява модального вікна (`src/shared/ui/BaseModal.vue`) та анімації списків у `CatalogPage`, `FavoritesPage` і `AdoptionsPage` (правила в `src/app/styles/main.scss`).
4. **`<KeepAlive>`** — збереження стану каталогу при поверненні з деталей породи (`<KeepAlive :include="['CatalogPage']">` у `src/app/App.vue` + `meta.keepAlive: true` для маршруту `/`).
5. **Темна тема з persistence** — composable `useTheme` (`src/shared/lib/useTheme.ts`), атрибут `data-theme`, збереження в `localStorage` (`pet-adoption:theme`) і кнопка перемикання в `src/widgets/app-header/ui/AppHeader.vue`.
6. **Розширена ARIA-доступність** — ролі та атрибути `role="status"`, `role="alert"`, `role="dialog"`, `aria-modal="true"`, `role="tablist"` / `role="tab"` / `aria-selected`, `aria-label`, `aria-expanded`, `aria-pressed` і `aria-hidden` у `shared/ui`, `widgets/app-header`, `features/`, `entities/adoption/ui` та сторінках.
7. **Navigation guard із `route.meta`** — `router.beforeEach` у `src/app/providers/router.ts` динамічно оновлює `document.title` із `meta.title`.
