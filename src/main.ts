import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import { trackScrollbarHover } from './utils/trackScrollbarHover'

const app = createApp(App)

app.use(createPinia())
app.use(router)

// Matomo: erro dentro de componente Vue não chega no window.onerror, então registra aqui
app.config.errorHandler = (err, _instance, info) => {
  console.error(err)
  const paq = (window as unknown as { _paq?: unknown[][] })._paq
  const msg = err instanceof Error ? err.stack || err.message : String(err)
  paq?.push(['trackEvent', 'JavaScript Errors', location.href, `Vue (${info}): ${msg.slice(0, 500)}`])
}

app.mount('#app')

trackScrollbarHover()
