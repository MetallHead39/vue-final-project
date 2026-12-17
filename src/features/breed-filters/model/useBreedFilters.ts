import { computed, nextTick, ref, watch } from 'vue'
import { useRoute, useRouter, type LocationQuery } from 'vue-router'
import type { Breed } from '@/entities/breed'
import { useDebouncedRef } from '@/shared/lib'

export type BreedSortOption = 'name-asc' | 'name-desc' | 'life-desc'

const VALID_SORTS: ReadonlySet<string> = new Set(['name-asc', 'name-desc', 'life-desc'])

function parseSort(raw: unknown): BreedSortOption {
  if (typeof raw === 'string' && VALID_SORTS.has(raw)) {
    return raw as BreedSortOption
  }
  return 'name-asc'
}

function parsePage(raw: unknown): number {
  const num = Number(raw)
  return Number.isInteger(num) && num > 0 ? num : 1
}

function areQueriesEqual(next: Record<string, string>, current: LocationQuery): boolean {
  const currentEntries = Object.entries(current).filter(
    ([, val]) => typeof val === 'string' && val.length > 0,
  )
  const nextKeys = Object.keys(next)
  if (nextKeys.length !== currentEntries.length) return false
  return nextKeys.every((key) => current[key] === next[key])
}

export function useBreedFilters(breedsGetter: () => Breed[]) {
  const route = useRoute()
  const router = useRouter()

  const search = ref(typeof route.query.q === 'string' ? route.query.q : '')
  const selectedGroup = ref(typeof route.query.group === 'string' ? route.query.group : '')
  const hypoallergenicOnly = ref(route.query.hypo === '1')
  const sortBy = ref<BreedSortOption>(parseSort(route.query.sort))
  const page = ref(parsePage(route.query.page))

  const debouncedSearch = useDebouncedRef(search, 300)
  let syncingFromRoute = false

  // Sync URL query params -> local state (supports reload and Back/Forward)
  watch(
    () => route.query,
    (query) => {
      if (route.path !== '/') return

      const nextSearch = typeof query.q === 'string' ? query.q : ''
      const nextGroup = typeof query.group === 'string' ? query.group : ''
      const nextHypo = query.hypo === '1'
      const nextSort = parseSort(query.sort)
      const nextPage = parsePage(query.page)

      if (
        search.value === nextSearch &&
        selectedGroup.value === nextGroup &&
        hypoallergenicOnly.value === nextHypo &&
        sortBy.value === nextSort &&
        page.value === nextPage
      ) {
        return
      }

      syncingFromRoute = true
      search.value = nextSearch
      selectedGroup.value = nextGroup
      hypoallergenicOnly.value = nextHypo
      sortBy.value = nextSort
      page.value = nextPage

      void nextTick(() => {
        syncingFromRoute = false
      })
    },
  )

  // Sync local state -> URL query params via router.replace
  watch(
    [debouncedSearch, selectedGroup, hypoallergenicOnly, sortBy, page],
    ([q, group, hypo, sort, currentPage]) => {
      if (syncingFromRoute || route.path !== '/') return

      const nextQuery: Record<string, string> = {}
      const trimmed = q.trim()
      if (trimmed) nextQuery.q = trimmed
      if (group) nextQuery.group = group
      if (hypo) nextQuery.hypo = '1'
      if (sort !== 'name-asc') nextQuery.sort = sort
      if (currentPage > 1) nextQuery.page = String(currentPage)

      if (!areQueriesEqual(nextQuery, route.query)) {
        void router.replace({ query: nextQuery })
      }
    },
  )

  const filteredAndSortedBreeds = computed<Breed[]>(() => {
    const queryLower = debouncedSearch.value.trim().toLowerCase()
    let list = [...breedsGetter()]

    if (queryLower) {
      list = list.filter(
        (b) =>
          b.name.toLowerCase().includes(queryLower) ||
          b.description.toLowerCase().includes(queryLower),
      )
    }

    if (selectedGroup.value) {
      list = list.filter((b) => b.groupId === selectedGroup.value)
    }

    if (hypoallergenicOnly.value) {
      list = list.filter((b) => b.hypoallergenic)
    }

    list.sort((a, b) => {
      if (sortBy.value === 'name-desc') return b.name.localeCompare(a.name)
      if (sortBy.value === 'life-desc') return b.lifeSpanMax - a.lifeSpanMax
      return a.name.localeCompare(b.name)
    })

    return list
  })

  function resetFilters(): void {
    search.value = ''
    selectedGroup.value = ''
    hypoallergenicOnly.value = false
    sortBy.value = 'name-asc'
    page.value = 1
  }

  return {
    search,
    selectedGroup,
    hypoallergenicOnly,
    sortBy,
    page,
    filteredAndSortedBreeds,
    resetFilters,
  }
}
