<template>
  <div class="profile-view">
    <h1>{{ $t('profile.title') }}</h1>

    <el-row :gutter="30">
      <el-col :span="8">
        <el-card class="profile-card">
          <div class="avatar-section">
            <el-avatar :size="100" :src="user?.avatar">
              {{ user?.name?.charAt(0).toUpperCase() }}
            </el-avatar>
            <h2>{{ user?.name }}</h2>
            <p>{{ user?.email }}</p>
          </div>

          <el-divider />

          <div class="settings-section">
            <h3>{{ $t('profile.settings') }}</h3>

            <el-form label-position="top">
              <el-form-item :label="$t('profile.language')">
                <el-select v-model="selectedLanguage" @change="updateLanguage">
                  <el-option label="English" value="en" />
                  <el-option label="中文" value="zh" />
                  <el-option label="日本語" value="ja" />
                  <el-option label="한국어" value="ko" />
                  <el-option label="Français" value="fr" />
                  <el-option label="Deutsch" value="de" />
                </el-select>
              </el-form-item>
            </el-form>
          </div>
        </el-card>
      </el-col>

      <el-col :span="16">
        <el-card class="favorites-card">
          <h3>{{ $t('profile.favorites') }}</h3>

          <el-empty v-if="!user?.favorites?.length" description="No favorites yet" />

          <div v-else class="favorites-grid">
            <el-card
              v-for="favorite in user.favorites"
              :key="favorite._id"
              class="favorite-item"
              shadow="hover"
              @click="$router.push(`/travel/${favorite._id}`)"
            >
              <img
                :src="favorite.images?.[0]?.url || '/placeholder.jpg'"
                :alt="favorite.name?.en"
              />
              <div class="favorite-info">
                <h4>{{ favorite.name?.en }}</h4>
                <p>{{ favorite.city }}</p>
              </div>
            </el-card>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/store/auth'
import { ElMessage } from 'element-plus'

const { locale } = useI18n()
const authStore = useAuthStore()

const user = computed(() => authStore.user)
const selectedLanguage = ref(locale.value)

const updateLanguage = (lang) => {
  locale.value = lang
  localStorage.setItem('language', lang)
  ElMessage.success('Language updated')
}

onMounted(() => {
  authStore.fetchUser()
})
</script>

<style scoped>
.profile-view {
  max-width: 1200px;
  margin: 0 auto;
}

h1 {
  font-size: 32px;
  color: #2c3e50;
  margin-bottom: 30px;
}

.profile-card {
  padding: 20px;
}

.avatar-section {
  text-align: center;
  padding: 20px 0;
}

.avatar-section h2 {
  margin-top: 15px;
  color: #2c3e50;
}

.avatar-section p {
  color: #7f8c8d;
  margin-top: 5px;
}

.settings-section h3 {
  color: #2c3e50;
  margin-bottom: 20px;
}

.favorites-card {
  padding: 20px;
}

.favorites-card h3 {
  color: #2c3e50;
  margin-bottom: 20px;
}

.favorites-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
}

.favorite-item {
  cursor: pointer;
  padding: 0;
}

.favorite-item img {
  width: 100%;
  height: 120px;
  object-fit: cover;
}

.favorite-info {
  padding: 15px;
}

.favorite-info h4 {
  color: #2c3e50;
  margin-bottom: 5px;
}

.favorite-info p {
  color: #7f8c8d;
  font-size: 14px;
}
</style>
