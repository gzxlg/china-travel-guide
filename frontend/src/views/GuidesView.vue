<template>
  <div class="guides-view">
    <h1>{{ $t('guides.title') }}</h1>
    <p class="subtitle">{{ $t('guides.subtitle') }}</p>

    <!-- Category Filter -->
    <div class="filter-section">
      <el-radio-group v-model="selectedCategory" @change="fetchGuides">
        <el-radio-button label="all">{{ $t('guides.categories.all') }}</el-radio-button>
        <el-radio-button
          v-for="cat in categories"
          :key="cat"
          :label="cat"
        >
          {{ $t(`guides.categories.${cat}`) }}
        </el-radio-button>
      </el-radio-group>
    </div>

    <!-- Guides List -->
    <el-skeleton v-if="loading" :rows="5" animated />
    <div v-else class="guides-grid">
      <el-card
        v-for="guide in guides"
        :key="guide._id"
        class="guide-card"
        shadow="hover"
        @click="$router.push(`/guides/${guide._id}`)"
      >
        <div class="guide-icon">
          <el-icon :size="40">
            <component :is="getIcon(guide.icon)" />
          </el-icon>
        </div>
        <h3>{{ guide.title?.[currentLang] }}</h3>
        <p>{{ truncate(guide.content?.[currentLang], 150) }}</p>
        <el-tag>{{ $t(`guides.categories.${guide.category}`) }}</el-tag>
      </el-card>
    </div>

    <el-empty v-if="!loading && guides.length === 0" :description="$t('common.noResults')" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { guideApi } from '@/api/guides'

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const loading = ref(false)
const guides = ref([])
const selectedCategory = ref('all')

const categories = ['language', 'culture', 'food', 'etiquette', 'daily-life', 'emergency']

const fetchGuides = async () => {
  loading.value = true
  try {
    const params = { lang: currentLang.value }
    if (selectedCategory.value !== 'all') {
      params.category = selectedCategory.value
    }
    const response = await guideApi.getAll(params)
    guides.value = response.data
  } catch (error) {
    console.error('Failed to fetch guides:', error)
  } finally {
    loading.value = false
  }
}

const getIcon = (iconName) => {
  const iconMap = {
    'info': 'InfoFilled',
    'language': 'ChatDotRound',
    'culture': 'Cherry',
    'food': 'Food',
    'etiquette': 'User',
    'daily-life': 'House',
    'emergency': 'Warning'
  }
  return iconMap[iconName] || 'Document'
}

const truncate = (text, length) => {
  if (!text) return ''
  return text.length > length ? text.substring(0, length) + '...' : text
}

onMounted(() => {
  fetchGuides()
})
</script>

<style scoped>
.guides-view {
  max-width: 1200px;
  margin: 0 auto;
}

h1 {
  font-size: 36px;
  color: #2c3e50;
  margin-bottom: 10px;
}

.subtitle {
  color: #7f8c8d;
  font-size: 18px;
  margin-bottom: 40px;
}

.filter-section {
  margin-bottom: 30px;
}

.guides-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.guide-card {
  cursor: pointer;
  transition: transform 0.3s;
}

.guide-card:hover {
  transform: translateY(-5px);
}

.guide-icon {
  color: #667eea;
  margin-bottom: 15px;
}

.guide-card h3 {
  font-size: 20px;
  color: #2c3e50;
  margin-bottom: 10px;
}

.guide-card p {
  color: #7f8c8d;
  line-height: 1.6;
  margin-bottom: 15px;
}
</style>
