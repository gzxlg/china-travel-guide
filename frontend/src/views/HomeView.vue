<template>
  <div class="home-view">
    <!-- Hero Section -->
    <section class="hero">
      <div class="hero-content">
        <h1>{{ $t('home.welcome') }}</h1>
        <p>{{ $t('home.description') }}</p>
        <el-button type="primary" size="large" @click="$router.push('/guides')">
          {{ $t('home.cta') }}
        </el-button>
      </div>
    </section>

    <!-- Features Section -->
    <section class="features">
      <h2>{{ $t('home.features.title') }}</h2>
      <div class="features-grid">
        <el-card
          v-for="feature in features"
          :key="feature.key"
          class="feature-card"
          shadow="hover"
          @click="$router.push(feature.path)"
        >
          <div class="feature-icon">
            <el-icon :size="48">
              <component :is="feature.icon" />
            </el-icon>
          </div>
          <h3>{{ $t(`home.features.${feature.key}.title`) }}</h3>
          <p>{{ $t(`home.features.${feature.key}.desc`) }}</p>
        </el-card>
      </div>
    </section>

    <!-- Popular Destinations Section -->
    <section class="popular-destinations">
      <h2>Popular Destinations</h2>
      <el-skeleton v-if="loading" :rows="3" animated />
      <div v-else class="destinations-grid">
        <el-card
          v-for="destination in popularDestinations"
          :key="destination._id"
          class="destination-card"
          :body-style="{ padding: '0' }"
          @click="$router.push(`/travel/${destination._id}`)"
        >
          <img
            :src="destination.images?.[0]?.url || '/placeholder.jpg'"
            :alt="destination.name?.en"
            class="destination-image"
          />
          <div class="destination-info">
            <h3>{{ destination.name?.en }}</h3>
            <p>{{ destination.city }}</p>
            <div class="destination-meta">
              <el-rate
                v-model="destination.rating"
                disabled
                show-score
                text-color="#ff9900"
              />
            </div>
          </div>
        </el-card>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { travelApi } from '@/api/travel'

const loading = ref(false)
const popularDestinations = ref([])

const features = [
  { key: 'guides', icon: 'Reading', path: '/guides' },
  { key: 'travel', icon: 'Location', path: '/travel' },
  { key: 'payment', icon: 'Wallet', path: '/payment' },
  { key: 'transport', icon: 'Van', path: '/transport' }
]

onMounted(async () => {
  loading.value = true
  try {
    const response = await travelApi.getPopular({ limit: 6 })
    popularDestinations.value = response.data
  } catch (error) {
    console.error('Failed to fetch popular destinations:', error)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.home-view {
  max-width: 1200px;
  margin: 0 auto;
}

/* Hero Section */
.hero {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 80px 40px;
  border-radius: 12px;
  margin-bottom: 60px;
  text-align: center;
}

.hero h1 {
  font-size: 48px;
  margin-bottom: 20px;
}

.hero p {
  font-size: 20px;
  margin-bottom: 30px;
  opacity: 0.9;
}

/* Features Section */
.features {
  margin-bottom: 60px;
}

.features h2 {
  text-align: center;
  font-size: 32px;
  margin-bottom: 40px;
  color: #2c3e50;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 30px;
}

.feature-card {
  text-align: center;
  padding: 30px;
  cursor: pointer;
  transition: transform 0.3s;
}

.feature-card:hover {
  transform: translateY(-5px);
}

.feature-icon {
  color: #667eea;
  margin-bottom: 20px;
}

.feature-card h3 {
  font-size: 20px;
  margin-bottom: 15px;
  color: #2c3e50;
}

.feature-card p {
  color: #7f8c8d;
  line-height: 1.6;
}

/* Popular Destinations */
.popular-destinations {
  margin-bottom: 60px;
}

.popular-destinations h2 {
  text-align: center;
  font-size: 32px;
  margin-bottom: 40px;
  color: #2c3e50;
}

.destinations-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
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

.destination-info {
  padding: 20px;
}

.destination-info h3 {
  font-size: 18px;
  margin-bottom: 8px;
  color: #2c3e50;
}

.destination-info p {
  color: #7f8c8d;
  margin-bottom: 10px;
}

.destination-meta {
  display: flex;
  align-items: center;
  gap: 10px;
}
</style>
