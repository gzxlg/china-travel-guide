<template>
  <div class="login-view">
    <el-card class="login-card">
      <h2>{{ $t('auth.login.title') }}</h2>

      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-position="top"
        @submit.prevent="handleLogin"
      >
        <el-form-item :label="$t('auth.login.email')" prop="email">
          <el-input
            v-model="form.email"
            type="email"
            placeholder="your@email.com"
            prefix-icon="Message"
          />
        </el-form-item>

        <el-form-item :label="$t('auth.login.password')" prop="password">
          <el-input
            v-model="form.password"
            type="password"
            placeholder="********"
            prefix-icon="Lock"
            show-password
          />
        </el-form-item>

        <el-form-item>
          <el-button
            type="primary"
            native-type="submit"
            :loading="loading"
            style="width: 100%"
          >
            {{ $t('auth.login.submit') }}
          </el-button>
        </el-form-item>
      </el-form>

      <div class="footer">
        <span>{{ $t('auth.login.noAccount') }}</span>
        <router-link to="/register">{{ $t('auth.login.register') }}</router-link>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@/store/auth'
import { ElMessage } from 'element-plus'

const router = useRouter()
const { t } = useI18n()
const authStore = useAuthStore()

const formRef = ref(null)
const loading = ref(false)

const form = reactive({
  email: '',
  password: ''
})

const rules = {
  email: [
    { required: true, message: 'Please enter email', trigger: 'blur' },
    { type: 'email', message: 'Please enter valid email', trigger: 'blur' }
  ],
  password: [
    { required: true, message: 'Please enter password', trigger: 'blur' },
    { min: 6, message: 'Password must be at least 6 characters', trigger: 'blur' }
  ]
}

const handleLogin = async () => {
  if (!formRef.value) return

  await formRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      try {
        await authStore.login(form)
        ElMessage.success('Login successful!')
        router.push('/')
      } catch (error) {
        ElMessage.error(error.message || 'Login failed')
      } finally {
        loading.value = false
      }
    }
  })
}
</script>

<style scoped>
.login-view {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 200px);
  padding: 40px 20px;
}

.login-card {
  width: 100%;
  max-width: 400px;
  padding: 20px;
}

.login-card h2 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 30px;
}

.footer {
  text-align: center;
  margin-top: 20px;
  color: #7f8c8d;
}

.footer a {
  color: #667eea;
  text-decoration: none;
  margin-left: 5px;
}

.footer a:hover {
  text-decoration: underline;
}
</style>
