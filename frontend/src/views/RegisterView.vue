<template>
  <div class="register-view">
    <el-card class="register-card">
      <h2>{{ $t('auth.register.title') }}</h2>

      <el-form
        ref="formRef"
        :model="form"
        :rules="rules"
        label-position="top"
        @submit.prevent="handleRegister"
      >
        <el-form-item :label="$t('auth.register.name')" prop="name">
          <el-input
            v-model="form.name"
            placeholder="Your name"
            prefix-icon="User"
          />
        </el-form-item>

        <el-form-item :label="$t('auth.register.email')" prop="email">
          <el-input
            v-model="form.email"
            type="email"
            placeholder="your@email.com"
            prefix-icon="Message"
          />
        </el-form-item>

        <el-form-item :label="$t('auth.register.password')" prop="password">
          <el-input
            v-model="form.password"
            type="password"
            placeholder="********"
            prefix-icon="Lock"
            show-password
          />
        </el-form-item>

        <el-form-item :label="$t('auth.register.confirmPassword')" prop="confirmPassword">
          <el-input
            v-model="form.confirmPassword"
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
            {{ $t('auth.register.submit') }}
          </el-button>
        </el-form-item>
      </el-form>

      <div class="footer">
        <span>{{ $t('auth.register.hasAccount') }}</span>
        <router-link to="/login">{{ $t('auth.register.login') }}</router-link>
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
  name: '',
  email: '',
  password: '',
  confirmPassword: ''
})

const validateConfirmPassword = (rule, value, callback) => {
  if (value !== form.password) {
    callback(new Error('Passwords do not match'))
  } else {
    callback()
  }
}

const rules = {
  name: [
    { required: true, message: 'Please enter name', trigger: 'blur' }
  ],
  email: [
    { required: true, message: 'Please enter email', trigger: 'blur' },
    { type: 'email', message: 'Please enter valid email', trigger: 'blur' }
  ],
  password: [
    { required: true, message: 'Please enter password', trigger: 'blur' },
    { min: 6, message: 'Password must be at least 6 characters', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: 'Please confirm password', trigger: 'blur' },
    { validator: validateConfirmPassword, trigger: 'blur' }
  ]
}

const handleRegister = async () => {
  if (!formRef.value) return

  await formRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      try {
        await authStore.register({
          name: form.name,
          email: form.email,
          password: form.password
        })
        ElMessage.success('Registration successful!')
        router.push('/')
      } catch (error) {
        ElMessage.error(error.message || 'Registration failed')
      } finally {
        loading.value = false
      }
    }
  })
}
</script>

<style scoped>
.register-view {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 200px);
  padding: 40px 20px;
}

.register-card {
  width: 100%;
  max-width: 400px;
  padding: 20px;
}

.register-card h2 {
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
