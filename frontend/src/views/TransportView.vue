<template>
  <div class="transport-view">
    <h1>{{ $t('transport.title') }}</h1>
    <p class="subtitle">{{ $t('transport.subtitle') }}</p>

    <!-- City and Type Filter -->
    <div class="filter-section">
      <el-select
        v-model="selectedCity"
        placeholder="Select city"
        clearable
        @change="fetchTransportGuides"
        style="width: 200px; margin-right: 20px;"
      >
        <el-option label="All Cities" value="" />
        <el-option label="Beijing" value="beijing" />
        <el-option label="Shanghai" value="shanghai" />
        <el-option label="Guangzhou" value="guangzhou" />
        <el-option label="Shenzhen" value="shenzhen" />
      </el-select>

      <el-select
        v-model="selectedType"
        placeholder="Select type"
        clearable
        @change="fetchTransportGuides"
        style="width: 200px;"
      >
        <el-option label="All Types" value="" />
        <el-option :label="$t('transport.types.subway')" value="subway" />
        <el-option :label="$t('transport.types.bus')" value="bus" />
        <el-option :label="$t('transport.types.taxi')" value="taxi" />
        <el-option :label="$t('transport.types.train')" value="train" />
        <el-option :label="$t('transport.types.bike')" value="bike" />
      </el-select>
    </div>

    <!-- Transport Guides Grid -->
    <el-skeleton v-if="loading" :rows="5" animated />
    <div v-else class="transport-grid">
      <el-card
        v-for="guide in transportGuides"
        :key="guide._id"
        class="transport-card"
        shadow="hover"
        @click="$router.push(`/transport/${guide._id}`)"
      >
        <div class="transport-icon">
          <el-icon :size="48">
            <component :is="getIcon(guide.type)" />
          </el-icon>
        </div>
        <h3>{{ guide.title?.[currentLang] }}</h3>
        <p>{{ guide.description?.[currentLang] }}</p>
        <div class="transport-meta">
          <el-tag>{{ $t(`transport.types.${guide.type}`) }}</el-tag>
          <el-tag type="info">{{ guide.city }}</el-tag>
        </div>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { transportApi } from '@/api/transport'

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const loading = ref(false)
const transportGuides = ref([])
const selectedCity = ref('')
const selectedType = ref('')

const fetchTransportGuides = async () => {
  loading.value = true
  try {
    const params = { lang: currentLang.value }
    if (selectedCity.value) params.city = selectedCity.value
    if (selectedType.value) params.type = selectedType.value

    const response = await transportApi.getAll(params)
    transportGuides.value = response.data
  } catch (error) {
    console.error('Failed to fetch transport guides:', error)
  } finally {
    loading.value = false
  }
}

const getIcon = (type) => {
  const iconMap = {
    'subway': 'Metro',
    'bus': 'Van',
    'taxi': 'Car',
    'train': 'Train',
    'plane': 'Plane',
    'bike': 'Bicycle'
  }
  return iconMap[type] || 'Location'
}

onMounted(() => {
  fetchTransportGuides()
})
</script>

<style scoped>
.transport-view {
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

.transport-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.transport-card {
  cursor: pointer;
  transition: transform 0.3s;
  text-align: center;
  padding: 20px;
}

.transport-card:hover {
  transform: translateY(-5px);
}

.transport-icon {
  color: #667eea;
  margin-bottom: 20px;
}

.transport-card h3 {
  font-size: 20px;
  color: #2c3e50;
  margin-bottom: 10px;
}

.transport-card p {
  color: #7f8c8d;
  line-height: 1.6;
  margin-bottom: 15px;
}

.transport-meta {
  display: flex;
  gap: 10px;
  justify-content: center;
}
</style>
