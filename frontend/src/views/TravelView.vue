<template>
  <div class="travel-view">
    <h1>{{ $t('travel.title') }}</h1>
    <p class="subtitle">{{ $t('travel.subtitle') }}</p>

    <!-- Search and Filter -->
    <div class="filter-section">
      <el-input
        v-model="searchQuery"
        placeholder="Search destinations..."
        prefix-icon="Search"
        clearable
        @input="handleSearch"
        style="max-width: 400px; margin-right: 20px;"
      />

      <el-select
        v-model="selectedCity"
        placeholder="Select city"
        clearable
        @change="fetchDestinations"
        style="width: 200px;"
      >
        <el-option
          v-for="city in cities"
          :key="city.value"
          :label="city.label"
          :value="city.value"
        />
      </el-select>
    </div>

    <!-- Destinations Grid -->
    <el-skeleton v-if="loading" :rows="5" animated />
    <div v-else class="destinations-grid">
      <el-card
        v-for="destination in destinations"
        :key="destination._id"
        class="destination-card"
        :body-style="{ padding: '0' }"
        shadow="hover"
        @click="$router.push(`/travel/${destination._id}`)"
      >
        <img
          :src="destination.images?.[0]?.url || '/placeholder.jpg'"
          :alt="destination.name?.[currentLang]"
          class="destination-image"
        />
        <div class="destination-content">
          <h3>{{ destination.name?.[currentLang] }}</h3>
          <p class="city">{{ $t(`travel.cities.${destination.city}`) }}</p>
          <div class="destination-meta">
            <el-rate
              v-model="destination.rating"
              disabled
              show-score
              :score-template="`${destination.rating}`"
            />
            <span class="reviews">({{ destination.reviewCount }} {{ $t('travel.reviews') }})</span>
          </div>
          <div class="price">
            <span v-if="destination.price > 0">
              ¥{{ destination.price }}
            </span>
            <span v-else>Free</span>
          </div>
        </div>
      </el-card>
    </div>

    <el-empty v-if="!loading && destinations.length === 0" :description="$t('common.noResults')" />

    <!-- Pagination -->
    <div v-if="pagination.total > 0" class="pagination">
      <el-pagination
        v-model:current-page="pagination.page"
        v-model:page-size="pagination.limit"
        :total="pagination.total"
        layout="prev, pager, next"
        @current-change="fetchDestinations"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { travelApi } from '@/api/travel'

const { locale, t } = useI18n()
const currentLang = computed(() => locale.value)

const loading = ref(false)
const destinations = ref([])
const searchQuery = ref('')
const selectedCity = ref('')

const pagination = ref({
  page: 1,
  limit: 12,
  total: 0
})

const cities = computed(() => [
  { value: '', label: t('travel.cities.all') },
  { value: 'beijing', label: t('travel.cities.beijing') },
  { value: 'shanghai', label: t('travel.cities.shanghai') },
  { value: 'guangzhou', label: t('travel.cities.guangzhou') },
  { value: 'shenzhen', label: t('travel.cities.shenzhen') },
  { value: 'chengdu', label: t('travel.cities.chengdu') },
  { value: 'hangzhou', label: t('travel.cities.hangzhou') },
  { value: 'xian', label: t('travel.cities.xian') },
  { value: 'nanjing', label: t('travel.cities.nanjing') },
  { value: 'wuhan', label: t('travel.cities.wuhan') }
])

let searchTimeout = null

const handleSearch = () => {
  clearTimeout(searchTimeout)
  searchTimeout = setTimeout(() => {
    fetchDestinations()
  }, 500)
}

const fetchDestinations = async () => {
  loading.value = true
  try {
    const params = {
      lang: currentLang.value,
      page: pagination.value.page,
      limit: pagination.value.limit
    }

    if (selectedCity.value) {
      params.city = selectedCity.value
    }

    const response = await travelApi.getAll(params)
    destinations.value = response.data
    pagination.value.total = response.pagination.total
  } catch (error) {
    console.error('Failed to fetch destinations:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchDestinations()
})
</script>

<style scoped>
.travel-view {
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
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
  flex-wrap: wrap;
}

.destinations-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  margin-bottom: 40px;
}

.destination-card {
  cursor: pointer;
  transition: transform 0.3s;
}

.destination-card:hover {
  transform: translateY(-5px);
}

.destination-image {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.destination-content {
  padding: 20px;
}

.destination-content h3 {
  font-size: 18px;
  color: #2c3e50;
  margin-bottom: 8px;
}

.city {
  color: #7f8c8d;
  margin-bottom: 10px;
}

.destination-meta {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 10px;
}

.reviews {
  color: #95a5a6;
  font-size: 14px;
}

.price {
  font-size: 20px;
  font-weight: bold;
  color: #667eea;
}

.pagination {
  display: flex;
  justify-content: center;
  margin-top: 40px;
}
</style>
