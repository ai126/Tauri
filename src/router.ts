import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('./views/Home.vue'),
    meta: {
      title: '塔罗牌解读'
    }
  },
  {
    path: '/spreads',
    name: 'Spreads',
    component: () => import('./views/Spreads.vue'),
    meta: {
      title: '牌阵选择'
    }
  },
  {
    path: '/drawing',
    name: 'Drawing',
    component: () => import('./views/Drawing.vue'),
    meta: {
      title: '互动抽牌室'
    }
  },
  {
    path: '/insight',
    name: 'Insight',
    component: () => import('./views/Insight.vue'),
    meta: {
      title: 'AI深度解析'
    }
  },
  {
    path: '/history',
    name: 'History',
    component: () => import('./views/History.vue'),
    meta: {
      title: '时空档案库'
    }
  },
  {
    path: '/profile',
    name: 'Profile',
    component: () => import('./views/Profile.vue'),
    meta: {
      title: '灵魂个人中心'
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, _from, next) => {
  document.title = to.meta.title as string || '塔罗牌解读'
  next()
})

export default router
