<template>
  <div class="nav-bar">
    <el-menu
      :default-active="activeIndex"
      mode="horizontal"
      :ellipsis="false"
      @select="handleSelect"
    >
      <el-menu-item index="home" @click="$router.push('/')">
        <el-icon><Compass /></el-icon>
        <span>{{ $t('app.title') }}</span>
      </el-menu-item>

      <el-menu-item index="guides" @click="$router.push('/guides')">
        <el-icon><Reading /></el-icon>
        {{ $t('nav.guides') }}
      </el-menu-item>

      <el-menu-item index="travel" @click="$router.push('/travel')">
        <el-icon><Location /></el-icon>
        {{ $t('nav.travel') }}
      </el-menu-item>

      <el-menu-item index="payment" @click="$router.push('/payment')">
        <el-icon><Wallet /></el-icon>
        {{ $t('nav.payment') }}
      </el-menu-item>

      <el-menu-item index="transport" @click="$router.push('/transport')">
        <el-icon><Van /></el-icon>
        {{ $t('nav.transport') }}
      </el-menu-item>

      <div class="flex-grow" />

      <el-sub-menu index="language">
        <template #title>
          <el-icon><Globe /></el-icon>
          {{ currentLanguage }}
        </template>
        <el-menu-item
          v-for="lang in languages"
          :key="lang.code"
          :index="`lang-${lang.code}`"
          @click="changeLanguage(lang.code)"
        >
          {{ lang.name }}
        </el-menu-item>
      </el-sub-menu>

      <el-menu-item v-if="!isAuthenticated" index="login" @click="$router.push('/login')">
        <el-icon><User /></el-icon>
        {{ $t('nav.login') }}
      </el-menu-item>

      <el-sub-menu v-else index="user">
        <template #title>
          <el-icon><UserFilled /></el-icon>
          {{ user?.name }}
        </template>
        <el-menu-item index="profile" @click="$router.push('/profile')">
          {{ $t('nav.profile') }}
        </el-menu-item>
        <el-menu-item index="logout" @click="handleLogout">
          {{ $t('nav.logout') }}
        </el-menu-item>
      </el-sub-menu>
    </el-menu>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/store/auth'
import { ElMessage } from 'element-plus'

const route = useRoute()
const router = useRouter()
const { locale } = useI18n()
const authStore = useAuthStore()

const activeIndex = computed(() => route.name || 'home')
const isAuthenticated = computed(() => authStore.isAuthenticated)
const user = computed(() => authStore.user)

const languages = [
  { code: 'en', name: 'English' },
  { code: 'zh', name: '中文' },
  { code: 'ja', name: '日本語' },
  { code: 'ko', name: '한국어' },
  { code: 'fr', name: 'Français' },
  { code: 'de', name: 'Deutsch' }
]

const currentLanguage = computed(() => {
  const lang = languages.find(l => l.code === locale.value)
  return lang?.name || 'English'
})

const changeLanguage = (lang) => {
  locale.value = lang
  localStorage.setItem('language', lang)
}

const handleSelect = (index) => {
  // Handle menu selection
}

const handleLogout = () => {
  authStore.logout()
  ElMessage.success('Logged out successfully')
  router.push('/')
}
</script>

<style scoped>
.nav-bar {
  max-width: 1400px;
  margin: 0 auto;
}

.flex-grow {
  flex-grow: 1;
}

.el-menu {
  border-bottom: none;
  padding: 0 20px;
}

.el-menu-item {
  font-size: 15px;
}
</style>
