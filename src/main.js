import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import { installPageTransitions } from './utils/motion'
import { rememberScroll } from './utils/scroll'
import './assets/main.css'
import './assets/motion.css'

const app = createApp(App)

app.use(createPinia())
app.use(router)
installPageTransitions(router)
rememberScroll()

app.mount('#app')
