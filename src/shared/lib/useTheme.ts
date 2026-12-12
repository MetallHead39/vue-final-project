import { ref, watchEffect } from 'vue'

export type ThemeMode = 'light' | 'dark'

const THEME_STORAGE_KEY = 'pet-adoption:theme'

const savedTheme = (localStorage.getItem(THEME_STORAGE_KEY) as ThemeMode | null) || 'light'
const theme = ref<ThemeMode>(savedTheme)

watchEffect(() => {
  document.documentElement.setAttribute('data-theme', theme.value)
  localStorage.setItem(THEME_STORAGE_KEY, theme.value)
})

export function useTheme() {
  function toggleTheme(): void {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
  }

  return {
    theme,
    toggleTheme,
  }
}
