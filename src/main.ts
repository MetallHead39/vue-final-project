import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from '@/app/App.vue'
import { piniaPersistPlugin } from '@/app/providers/piniaPersist'
import { router } from '@/app/providers/router'
import '@/app/styles/main.scss'

const pinia = createPinia()
pinia.use(piniaPersistPlugin)

const app = createApp(App)
app.use(pinia)
app.use(router)
app.mount('#app')
