// 正确导入 Vue Router 4.x
import { createRouter, createWebHistory } from 'vue-router'


const routes = [
  {
    path: '/',
    redirect: '/login'
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/view/login/index.vue')
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL), // 对应旧版 mode: 'history'
  routes
})

export default router