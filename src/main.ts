import './assets/main.css'
import 'leaflet/dist/leaflet.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router'
import VueECharts from 'vue-echarts'

const app = createApp(App)

app.use(createPinia())
app.use(router)
app.component('VueECharts', VueECharts)
app.mount('#app')
