<template>
  <div class="payment-view">
    <h1>{{ $t('payment.title') }}</h1>
    <p class="subtitle">{{ $t('payment.subtitle') }}</p>

    <!-- Payment Types -->
    <el-skeleton v-if="loading" :rows="5" animated />
    <div v-else class="payment-grid">
      <el-card
        v-for="guide in paymentGuides"
        :key="guide._id"
        class="payment-card"
        shadow="hover"
        @click="$router.push(`/payment/${guide._id}`)"
      >
        <div class="payment-icon">
          <el-icon :size="48">
            <component :is="getIcon(guide.type)" />
          </el-icon>
        </div>
        <h3>{{ guide.title?.[currentLang] }}</h3>
        <p>{{ truncate(guide.content?.[currentLang], 120) }}</p>
        <el-tag>{{ $t(`payment.types.${guide.type}`) }}</el-tag>
      </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { paymentApi } from '@/api/payment'

const { locale } = useI18n()
const currentLang = computed(() => locale.value)

const loading = ref(false)
const paymentGuides = ref([])

const fetchPaymentGuides = async () => {
  loading.value = true
  try {
    const response = await paymentApi.getAll({ lang: currentLang.value })
    paymentGuides.value = response.data
  } catch (error) {
    console.error('Failed to fetch payment guides:', error)
  } finally {
    loading.value = false
  }
}

const getIcon = (type) => {
  const iconMap = {
    'wechat': 'ChatDotRound',
    'alipay': 'Wallet',
    'bank': 'OfficeBuilding',
    'cash': 'Money',
    'card': 'CreditCard'
  }
  return iconMap[type] || 'Wallet'
}

const truncate = (text, length) => {
  if (!text) return ''
  return text.length > length ? text.substring(0, length) + '...' : text
}

onMounted(() => {
  fetchPaymentGuides()
})
</script>

<style scoped>
.payment-view {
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

.payment-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 30px;
}

.payment-card {
  cursor: pointer;
  transition: transform 0.3s;
  text-align: center;
  padding: 20px;
}

.payment-card:hover {
  transform: translateY(-5px);
}

.payment-icon {
  color: #667eea;
  margin-bottom: 20px;
}

.payment-card h3 {
  font-size: 20px;
  color: #2c3e50;
  margin-bottom: 10px;
}

.payment-card p {
  color: #7f8c8d;
  line-height: 1.6;
  margin-bottom: 15px;
}
</style>
