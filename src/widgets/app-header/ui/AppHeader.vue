<script setup lang="ts">
import { useTheme } from '@/shared/lib'
import { BaseButton } from '@/shared/ui'

const { theme, toggleTheme } = useTheme()
</script>

<template>
  <header class="app-header">
    <div class="app-header__inner">
      <RouterLink to="/" class="app-header__brand">
        🐾 Pet Adoption
      </RouterLink>

      <nav class="app-header__nav" aria-label="Головна навігація">
        <RouterLink to="/" class="app-header__link">Каталог порід</RouterLink>
      </nav>

      <BaseButton variant="secondary" size="sm" @click="toggleTheme">
        {{ theme === 'light' ? '🌙 Темна' : '☀️ Світла' }}
      </BaseButton>
    </div>
  </header>
</template>

<style scoped lang="scss">
.app-header {
  position: sticky;
  top: 0;
  z-index: 40;
  border-bottom: 1px solid var(--color-border);
  background: var(--color-surface);

  &__inner {
    max-width: 1180px;
    margin: 0 auto;
    padding: 0.85rem 1.25rem;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    flex-wrap: wrap;
  }

  &__brand {
    font-weight: 800;
    font-size: 1.15rem;
    text-decoration: none;
    color: var(--color-primary);
  }

  &__nav {
    display: flex;
    align-items: center;
    gap: 1rem;
  }

  &__link {
    text-decoration: none;
    font-weight: 600;
    font-size: 0.92rem;
    color: var(--color-text-muted);

    &.router-link-exact-active {
      color: var(--color-primary);
    }
  }
}
</style>
