import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView
    },
    {
      path: '/guides',
      name: 'guides',
      component: () => import('@/views/GuidesView.vue')
    },
    {
      path: '/guides/:id',
      name: 'guide-detail',
      component: () => import('@/views/GuideDetailView.vue')
    },
    {
      path: '/travel',
      name: 'travel',
      component: () => import('@/views/TravelView.vue')
    },
    {
      path: '/travel/:id',
      name: 'travel-detail',
      component: () => import('@/views/TravelDetailView.vue')
    },
    {
      path: '/payment',
      name: 'payment',
      component: () => import('@/views/PaymentView.vue')
    },
    {
      path: '/payment/:id',
      name: 'payment-detail',
      component: () => import('@/views/PaymentDetailView.vue')
    },
    {
      path: '/transport',
      name: 'transport',
      component: () => import('@/views/TransportView.vue')
    },
    {
      path: '/transport/:id',
      name: 'transport-detail',
      component: () => import('@/views/TransportDetailView.vue')
    },
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue')
    },
    {
      path: '/register',
      name: 'register',
      component: () => import('@/views/RegisterView.vue')
    },
    {
      path: '/profile',
      name: 'profile',
      component: () => import('@/views/ProfileView.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue')
    }
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// Navigation guard for protected routes
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')

  if (to.meta.requiresAuth && !token) {
    next('/login')
  } else {
    next()
  }
})

export default router
