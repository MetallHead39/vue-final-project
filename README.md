# Pet Adoption — Каталог порід та платформа усиновлення тварин (Команда №5)

Підсумковий SPA-застосунок з курсу **Vue 3, TypeScript, API, Pinia та архітектура Feature-Sliced Design (Лабораторна робота №7)**.

## Команда проєкту та розподіл зон відповідальності (FSD)

1. **Олександр Сапіга (Team Lead)** — архітектурний каркас FSD, CI/CD (`GitHub Actions`), налаштування HTTP-клієнта (`shared/api`), DTO-мапери та `breedRepository`, плагін persistence для Pinia, конфігурація роутингу та навігаційних гардів (`app/providers`).
2. **Владислав Лахман** — сторінки каталогу (`pages/catalog`) та деталей породи (`pages/breed-details`), композиційна логіка пошуку, фільтрації за групами порід, сортування та двостороння синхронізація з `route.query` (`features/breed-filters`).
3. **Андрій Федчак** — клієнтські CRUD-сутності оголошень та заявок на усиновлення (`entities/adoption`), сторінка прихистку (`pages/adoptions`), форми з валідацією на основі **VeeValidate + Zod** (`features/adoption-form`).
4. **Олександр Мостбауер** — бібліотека перевикористовуваних UI-компонентів (`shared/ui`: `BaseButton`, `BaseInput`, `BaseModal`, `AsyncStateWrapper`), віджет навігації (`widgets/app-header`), стилізація **SCSS + BEM** та темна тема.

## Предметна область та API

- **Джерело даних:** [Dog API v2](https://dogapi.dog/api/v2) (формат `JSON:API`).
- **Пов'язані ресурси:** породи собак (`/breeds`, `/breeds/:id`) та групи порід (`/groups`, `/groups/:id`).
- **Ізоляція DTO:** сирі ресурси `JSON:API` перетворюються у плоскі доменні моделі (`Breed`, `BreedGroup`) на рівні `entities/breed/api/breedMapper.ts` та не протікають у UI-компоненти.

## Розподіл Server State та Client State

- **Server State:** дані про породи, пагінацію та групи порід завантажуються через `breedRepository`, стан запитів (`loading`, `error`, `data`) інкапсульовано у `useBreedsStore` та `useBreedDetails`.
- **Client / UI State:** список обраних порід (`favoriteIds`), власні оголошення тварин (`listings`), заявки на усиновлення (`applications`) та обрана тема (`theme`) зберігаються у Pinia (`setup store`) із автоматичною синхронізацією в `localStorage`.

## Реалізовані розширення (5 для команди з 4 студентів)

1. Валідація форм через **VeeValidate + Zod** (`toTypedSchema`).
2. Ліниве завантаження сторінок (**Lazy routes** `() => import(...)`).
3. **Navigation Guards** із типізованим `route.meta`.
4. Анімації переходів через `<Transition>` та `<TransitionGroup>`.
5. Темна тема з persistence + кешування каталогу через `<KeepAlive>`.

## Інструкція запуску

```bash
npm install
npm run dev
```

Перевірка якості коду (ті самі кроки виконуються у GitHub Actions CI перед merge PR):

```bash
npm run lint
npm run type-check
npm run build
```
