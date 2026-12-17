import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

declare module 'vue-router' {
  interface RouteMeta {
    title?: string
    keepAlive?: boolean
  }
}

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'catalog',
    component: () => import('@/pages/catalog').then((m) => m.CatalogPage),
    meta: { title: 'Каталог порід — Pet Adoption', keepAlive: true },
  },
  {
    path: '/breeds/:id',
    name: 'breed-details',
    component: () => import('@/pages/breed-details').then((m) => m.BreedDetailsPage),
    meta: { title: 'Деталі породи — Pet Adoption' },
  },
  {
    path: '/adoptions',
    name: 'adoptions',
    component: () => import('@/pages/adoptions').then((m) => m.AdoptionsPage),
    meta: { title: 'Прихисток та заявки — Pet Adoption' },
  },
  {
    path: '/favorites',
    name: 'favorites',
    component: () => import('@/pages/favorites').then((m) => m.FavoritesPage),
    meta: { title: 'Обрані породи — Pet Adoption' },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/pages/not-found').then((m) => m.NotFoundPage),
    meta: { title: '404 — Сторінку не знайдено' },
  },
]

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(_to, _from, savedPosition) {
    return savedPosition || { top: 0 }
  },
})

router.beforeEach((to) => {
  if (to.meta.title) {
    document.title = to.meta.title
  }
})
