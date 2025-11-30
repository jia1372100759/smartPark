import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import '@/assets/style.css'
import '@/assets/animate.css'
import '@/assets/reset.css'
// import ElementPlus from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'

const app = createApp(App)

// app.use(ElementPlus)

// createApp(App).use(store).use(router).use(ElementUI).mount('#app')
app.use(store).use(router).mount('#app')
