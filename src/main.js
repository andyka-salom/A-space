import { createApp } from 'vue'
import { createHead } from '@unhead/vue'
import App from './App.vue'
import router from './router'
import { initAnalytics } from './composables/useAnalytics'
import './assets/main.css'

const app = createApp(App)
const head = createHead()

app.use(router)
app.use(head)

initAnalytics()

app.mount('#app')
