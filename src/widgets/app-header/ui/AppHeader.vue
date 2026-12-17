<script setup lang="ts">
import { ref } from 'vue'
import { useBreedsStore } from '@/entities/breed'
import { useTheme } from '@/shared/lib'
import { BaseButton } from '@/shared/ui'

const breedsStore = useBreedsStore()
const { theme, toggleTheme } = useTheme()
const isMenuOpen = ref(false)

function closeMenu(): void {
  isMenuOpen.value = false
}
</script>

<template>
  <header class="app-header">
    <div class="app-header__inner">
      <RouterLink to="/" class="app-header__brand" @click="closeMenu">
        🐾 Pet Adoption
      </RouterLink>

      <div class="app-header__controls">
        <BaseButton
          variant="secondary"
          size="sm"
          :aria-label="theme === 'light' ? 'Увімкнути темну тему' : 'Увімкнути світлу тему'"
          @click="toggleTheme"
        >
          {{ theme === 'light' ? '🌙 Темна' : '☀️ Світла' }}
        </BaseButton>

        <button
          type="button"
          class="app-header__burger"
          :aria-expanded="isMenuOpen"
          aria-label="Перемкнути меню навігації"
          @click="isMenuOpen = !isMenuOpen"
        >
          {{ isMenuOpen ? '✕' : '☰' }}
        </button>
      </div>

      <nav
        class="app-header__nav"
        :class="{ 'app-header__nav--open': isMenuOpen }"
        aria-label="Головна навігація"
      >
        <RouterLink to="/" class="app-header__link" @click="closeMenu">
          Каталог порід
        </RouterLink>
        <RouterLink to="/favorites" class="app-header__link" @click="closeMenu">
          Обране ({{ breedsStore.favoritesCount }})
        </RouterLink>
        <RouterLink to="/adoptions" class="app-header__link" @click="closeMenu">
          Прихисток
        </RouterLink>
      </nav>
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
    @include container;
    padding-top: 0.85rem;
    padding-bottom: 0.85rem;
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

  &__controls {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    order: 3;
  }

  &__burger {
    display: none;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    border: 1px solid var(--color-border);
    border-radius: $radius-md;
    background: var(--color-surface);
    color: var(--color-text);
    font-size: 1.05rem;
    cursor: pointer;
  }

  &__nav {
    display: flex;
    align-items: center;
    gap: 1.1rem;
    order: 2;
  }

  &__link {
    text-decoration: none;
    font-weight: 600;
    font-size: 0.92rem;
    color: var(--color-text-muted);
    padding: 0.25rem 0;
    transition: color 0.15s ease;

    &:hover {
      color: var(--color-text);
    }

    &.router-link-exact-active {
      color: var(--color-primary);
    }
  }

  @media (max-width: 680px) {
    &__controls {
      order: 2;
    }

    &__burger {
      display: inline-flex;
    }

    &__nav {
      display: none;
      order: 3;
      width: 100%;
      flex-direction: column;
      align-items: flex-start;
      gap: 0.5rem;
      padding-top: 0.75rem;
      border-top: 1px solid var(--color-border);

      &--open {
        display: flex;
      }
    }

    &__link {
      width: 100%;
      padding: 0.35rem 0;
    }
  }
}
</style>
