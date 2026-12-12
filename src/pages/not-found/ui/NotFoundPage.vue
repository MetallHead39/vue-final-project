<script setup lang="ts">
import { useRouter } from 'vue-router'
import { BaseButton } from '@/shared/ui'

const router = useRouter()
</script>

<template>
  <section class="not-found">
    <h1>404</h1>
    <p>Сторінку не знайдено або її було переміщено.</p>
    <BaseButton @click="router.push('/')">Повернутися на головну</BaseButton>
  </section>
</template>

<style scoped lang="scss">
.not-found {
  text-align: center;
  padding: 4rem 1rem;

  h1 {
    font-size: 4rem;
    margin: 0;
    color: var(--color-primary);
  }
}
</style>
