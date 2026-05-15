<template>
  <div class="detail-view">
    <el-page-header @back="$router.back()">
      <template #content>
        <span class="text-large font-600 mr-3">{{ destination?.name?.[currentLang] }}</span>
      </template>
    </el-page-header>

    <el-skeleton v-if="loading" :rows="10" animated style="margin-top: 30px;" />

    <div v-else-if="destination" class="content">
      <!-- Image Gallery -->
      <el-carousel
        v-if="destination.images?.length"
        :interval="5000"
        height="400px"
        class="image-carousel"
      >
        <el-carousel-item v-for="(image, index) in destination.images" :key="index">
          <img :src="image.url" :alt="image.caption" class="carousel-image" />
        </el-carousel-item>
      </el-carousel>

      <el-card class="info-card">
        <div class="destination-header">
          <div>
            <h1>{{ destination.name?.[currentLang] }}</h1>
            <p class="city">{{ $t(`travel.cities.${destination.city}`) }}</p>
          </div>
          <div class="meta">
            <el-rate v-model="destination.rating" disabled show-score />
            <span class="price">¥{{ destination.price || 'Free' }}</span>
          </div>
        </div>

        <el-divider />

        <div class="description">
          <h3>Description</h3>
          <p>{{ destination.description?.[currentLang] }}</p>
        </div>

        <el-divider />

        <div class="details">
          <el-descriptions :column="1" border>
            <el-descriptions-item label="Address">
              {{ destination.address?.[currentLang] }}
            </el-descriptions-item>
            <el-descriptions-item label="Opening Hours">
              {{ destination.openingHours?.weekdays }}
            </el-descriptions-item>
            <el-descriptions-item label="Contact">
              {{ destination.contact?.phone }}
            </el-descriptions-item>
          </el-descriptions>
        </div>

        <div v-if="destination.tips?.[currentLang]?.length" class="tips-section">
          <h3>Tips</h3>
          <ul>
            <li v-for="(tip, index) in destination.tips[currentLang]" :key="index">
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
import { travelApi } from '@/api/travel'

const route = useRoute()
const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const loading = ref(false)
const destination = ref(null)

const fetchDestination = async () => {
  loading.value = true
  try {
    const response = await travelApi.getById(route.params.id, { lang: currentLang.value })
    destination.value = response.data
  } catch (error) {
    console.error('Failed to fetch destination:', error)
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchDestination()
})
</script>

<style scoped>
.detail-view {
  max-width: 1000px;
  margin: 0 auto;
}

.content {
  margin-top: 30px;
}

.image-carousel {
  margin-bottom: 30px;
  border-radius: 12px;
  overflow: hidden;
}

.carousel-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.info-card {
  padding: 30px;
}

.destination-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.destination-header h1 {
  font-size: 28px;
  color: #2c3e50;
  margin-bottom: 10px;
}

.city {
  color: #7f8c8d;
  font-size: 16px;
}

.meta {
  text-align: right;
}

.price {
  display: block;
  font-size: 24px;
  font-weight: bold;
  color: #667eea;
  margin-top: 10px;
}

.description h3,
.tips-section h3 {
  color: #2c3e50;
  margin-bottom: 15px;
}

.description p {
  line-height: 1.8;
  color: #5a6e7f;
}

.details {
  margin-bottom: 30px;
}

.tips-section {
  margin-top: 30px;
  padding-top: 30px;
  border-top: 1px solid #e4e7ed;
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
