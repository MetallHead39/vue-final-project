<script setup lang="ts">
import { AppHeader } from '@/widgets/app-header'
</script>

<template>
  <div class="app-shell">
    <AppHeader />

    <main class="app-shell__main">
      <RouterView v-slot="{ Component, route }">
        <Transition name="fade" mode="out-in">
          <KeepAlive :include="['CatalogPage']">
            <component :is="Component" :key="route.path" />
          </KeepAlive>
        </Transition>
      </RouterView>
    </main>
  </div>
</template>

<style scoped lang="scss">
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;

  &__main {
    width: 100%;
    max-width: 1180px;
    margin: 0 auto;
    padding: 1.75rem 1.25rem 3rem;
    flex: 1;
  }
}
</style>
