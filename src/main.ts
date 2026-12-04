import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import '@fontsource-variable/plus-jakarta-sans'
import './style.css'
import App from './App.vue'
import DashboardView from './views/DashboardView.vue'
import DocumentsView from './views/DocumentsView.vue'
import UploadView from './views/UploadView.vue'
import AlertsView from './views/AlertsView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'dashboard', component: DashboardView },
    { path: '/documentos', name: 'documentos', component: DocumentsView },
    { path: '/enviar', name: 'enviar', component: UploadView },
    { path: '/alertas', name: 'alertas', component: AlertsView },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior: () => ({ top: 0 }),
})

createApp(App).use(router).mount('#app')
