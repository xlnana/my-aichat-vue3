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
  },
  // {
  //   path: '/chat',
  //   name: 'Chat',
  //    meta: {title:'聊天界面'},
  //   component: () => import('@/components/ChatBox.vue')
  // },
  {
    path: '/index',
    name: 'Index',
    meta: {title:'主页'},
    component: () => import('@/view/index/index.vue'),
    children: [
      {
        path: '', // 默认子路由，访问 /index 时显示
        redirect: '/index/main'
      },
      {
        path: '/index/main', // 访问路径为 /index/main
        name: 'Main',
        meta: { title: '首页内容' },
        component: () => import('@/components/main.vue')
      },
      {
        path: '/index/user', // 访问路径为 /index/user
        name: 'User',
        meta: { title: '用户管理' },
        component: () => import('@/components/User.vue') // 需新建该文件
      },
      {
       path: '/index/chat',
       name: 'Chat',
       meta: {title:'聊天界面'},
       component: () => import('@/components/ChatBox.vue')
  },
       {
        path: '/index/data', // 访问路径为 /index/user
        name: 'Data',
        meta: { title: '数据分析' },
        component: () => import('@/components/Data.vue') // 需新建该文件
      },
       {
        path: '/index/setting', // 访问路径为 /index/user
        name: 'Setting',
        meta: { title: '系统设置' },
        component: () => import('@/components/Setting.vue') // 需新建该文件
      },

    ]
  },
  {
    path: '/header',
    name: 'Header',
    meta: {title:'头部导航栏'},
    component: () => import('@/layout/header/header.vue')
  },
  {
    path: '/aside',
    name: 'Aside',
    meta: {title:'侧边导航栏'},
    component: () => import('@/layout/aside/aside.vue')
  },
  
  {
    path: '/footer',
    name: 'Footer',
    meta: {title:'底部导航栏'},
    component: () => import('@/layout/footer/footer.vue')

  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL), // 对应旧版 mode: 'history'
  routes
})

export default router