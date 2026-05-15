<template>
  <div class="detail-view">
    <el-page-header @back="$router.back()">
      <template #content>
        <span class="text-large font-600 mr-3">{{ guide?.title?.[currentLang] }}</span>
      </template>
    </el-page-header>

    <el-skeleton v-if="loading" :rows="10" animated style="margin-top: 30px;" />

    <div v-else-if="guide" class="content">
      <el-card class="main-card">
        <div class="guide-header">
          <el-tag size="large">{{ $t(`guides.categories.${guide.category}`) }}</el-tag>
        </div>

        <div class="guide-content" v-html="guide.content?.[currentLang]"></div>

        <div v-if="guide.tips?.[currentLang]?.length" class="tips-section">
          <h3>{{ $t('payment.tips') }}</h3>
          <ul>
            <li v-for="(tip, index) in guide.tips[currentLang]" :key="index">
              {{ tip }}
            </li>
          </ul>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { guideApi } from '@/api/guides'

const route = useRoute()
const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const loading = ref(false)
const guide = ref(null)

const fetchGuide = async () => {
  loading.value = true
  try {
    const response = await guideApi.getById(route.params.id, { lang: currentLang.value })
    guide.value = response.data
  } catch (error) {
    console.error('Failed to fetch guide:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchGuide()
})
</script>

<style scoped>
.detail-view {
  max-width: 900px;
  margin: 0 auto;
}

.content {
  margin-top: 30px;
}

.main-card {
  padding: 20px;
}

.guide-header {
  margin-bottom: 30px;
}

.guide-content {
  line-height: 1.8;
  color: #2c3e50;
  font-size: 16px;
}

.tips-section {
  margin-top: 40px;
  padding-top: 30px;
  border-top: 1px solid #e4e7ed;
}

.tips-section h3 {
  color: #667eea;
  margin-bottom: 15px;
}

.tips-section ul {
  list-style: disc;
  padding-left: 20px;
}

.tips-section li {
  margin-bottom: 10px;
  color: #5a6e7f;
}
</style>
