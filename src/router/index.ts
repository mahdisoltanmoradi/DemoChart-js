import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import ChartTest from '@/components/ChartTest.vue'
import AboutView from '@/views/AboutView.vue'
import UserList from '@/components/UserList.vue'
import EChartTest from '@/components/EChartTest.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/about',
      name: 'about',
      component: AboutView,
    },
    {
      path: '/Chart',
      name: 'Chart',
      component: ChartTest,
    },
    {
      path: '/EChart',
      name: 'EChart',
      component: EChartTest,
    },
    {
      path: '/UserList',
      name: 'UserList',
      component: UserList,
    },
  ],
})

export default router
