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
          <el-tag size="large" :type="getTypeColor(guide.type)">
            {{ $t(`payment.types.${guide.type}`) }}
          </el-tag>
        </div>

        <div class="guide-content">
          <p>{{ guide.content?.[currentLang] }}</p>
        </div>

        <div v-if="guide.steps?.[currentLang]?.length" class="steps-section">
          <h3>{{ $t('payment.steps') }}</h3>
          <el-steps direction="vertical" :active="guide.steps[currentLang].length">
            <el-step
              v-for="(step, index) in guide.steps[currentLang]"
              :key="index"
              :title="`Step ${index + 1}`"
              :description="step"
            />
          </el-steps>
        </div>

        <div v-if="guide.tips?.[currentLang]?.length" class="tips-section">
          <h3>{{ $t('payment.tips') }}</h3>
          <ul>
            <li v-for="(tip, index) in guide.tips[currentLang]" :key="index">
              {{ tip }}
            </li>
          </ul>
        </div>

        <div v-if="guide.warnings?.[currentLang]?.length" class="warnings-section">
          <h3>{{ $t('payment.warnings') }}</h3>
          <el-alert
            v-for="(warning, index) in guide.warnings[currentLang]"
            :key="index"
            :title="warning"
            type="warning"
            :closable="false"
            style="margin-bottom: 10px;"
          />
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { paymentApi } from '@/api/payment'

const route = useRoute()
const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const loading = ref(false)
const guide = ref(null)

const fetchGuide = async () => {
  loading.value = true
  try {
    const response = await paymentApi.getById(route.params.id, { lang: currentLang.value })
    guide.value = response.data
  } catch (error) {
    console.error('Failed to fetch payment guide:', error)
  } finally {
    loading.value = false
  }
}

const getTypeColor = (type) => {
  const colorMap = {
    'wechat': 'success',
    'alipay': 'primary',
    'bank': 'info',
    'cash': 'warning',
    'card': ''
  }
  return colorMap[type] || ''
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
  padding: 30px;
}

.guide-header {
  margin-bottom: 30px;
}

.guide-content {
  line-height: 1.8;
  color: #2c3e50;
  font-size: 16px;
  margin-bottom: 30px;
}

.steps-section,
.tips-section,
.warnings-section {
  margin-top: 40px;
  padding-top: 30px;
  border-top: 1px solid #e4e7ed;
}

.steps-section h3,
.tips-section h3,
.warnings-section h3 {
  color: #667eea;
  margin-bottom: 20px;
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
