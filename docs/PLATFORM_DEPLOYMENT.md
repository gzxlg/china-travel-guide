# 平台托管部署指南

本指南将帮助您将 China Travel Guide 部署到云平台，实现快速上线。

## 部署架构

```
前端 (Vercel/Netlify)  →  后端 API (Railway/Render)  →  MongoDB Atlas
     ↓                            ↓                           ↓
  静态网站                    Node.js 应用                 云数据库
```

## 准备工作

### 1. 创建代码仓库

```bash
# 初始化 Git 仓库
cd china-travel-guide
git init

# 添加 .gitignore
# (已创建)

# 提交代码
git add .
git commit -m "Initial commit"

# 推送到 GitHub
# 在 GitHub 创建新仓库后：
git remote add origin https://github.com/YOUR_USERNAME/china-travel-guide.git
git branch -M main
git push -u origin main
```

### 2. 注册平台账号

- **MongoDB Atlas** (数据库): https://www.mongodb.com/cloud/atlas
- **Railway** (后端): https://railway.app 或 **Render**: https://render.com
- **Vercel** (前端): https://vercel.com 或 **Netlify**: https://netlify.com

---

## 第一步：部署数据库 (MongoDB Atlas)

### 1. 创建 MongoDB Atlas 账号

1. 访问 https://www.mongodb.com/cloud/atlas
2. 点击 "Try Free" 注册
3. 选择免费套餐 (M0 Sandbox - Free Forever)

### 2. 创建集群

1. 选择云服务商和地区（推荐：AWS, Singapore 或 Hong Kong）
2. 点击 "Create Cluster"
3. 等待集群创建完成（约 5-10 分钟）

### 3. 创建数据库用户

1. 左侧菜单 → "Database Access"
2. 点击 "Add New Database User"
3. 选择 "Password" 认证方式
4. 输入用户名和密码（保存好！）
5. 权限选择 "Read and write to any database"
6. 点击 "Add User"

### 4. 配置网络访问

1. 左侧菜单 → "Network Access"
2. 点击 "Add IP Address"
3. 点击 "Allow Access from Anywhere" (输入 `0.0.0.0/0`)
4. 点击 "Confirm"

### 5. 获取连接字符串

1. 左侧菜单 → "Database"
2. 点击 "Connect"
3. 选择 "Connect your application"
4. Driver: Node.js, Version: 5.5 or later
5. 复制连接字符串，格式如下：
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. 将 `<username>` 和 `<password>` 替换为您的实际值
7. 在 `mongodb.net/` 后添加数据库名：
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/china_travel_guide?retryWrites=true&w=majority
   ```

---

## 第二步：部署后端 API

### 选项 A：使用 Railway（推荐）

#### 1. 连接 GitHub

1. 访问 https://railway.app
2. 点击 "Start a New Project"
3. 选择 "Deploy from GitHub repo"
4. 授权 Railway 访问您的 GitHub
5. 选择 `china-travel-guide` 仓库

#### 2. 配置后端

1. 点击 "Settings"
2. Root Directory: `backend`
3. 点击 "Variables" 标签
4. 添加环境变量：

```
NODE_ENV=production
PORT=3000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/china_travel_guide?retryWrites=true&w=majority
JWT_SECRET=your_very_secure_random_string_here
JWT_EXPIRES_IN=7d
CORS_ORIGIN=https://your-frontend-url.vercel.app
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

#### 3. 部署

1. 点击 "Deploy"
2. 等待构建完成
3. 在 "Settings" → "Domains" 中添加自定义域名或使用默认域名
4. 获取后端 URL，例如：`https://china-travel-api.up.railway.app`

#### 4. 测试 API

访问：`https://your-railway-url/api/health`

应该看到：
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00.000Z",
  "uptime": 10.5
}
```

#### 5. 导入种子数据

**方法 1：使用 Railway CLI**

```bash
# 安装 Railway CLI
npm install -g @railway/cli

# 登录
railway login

# 连接项目
railway link

# 进入 backend 目录
cd backend

# 运行种子脚本
railway run npm run seed
```

**方法 2：本地连接远程数据库**

```bash
# 修改本地 backend/.env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/china_travel_guide?retryWrites=true&w=majority

# 运行种子脚本
cd backend
npm run seed
```

---

### 选项 B：使用 Render

#### 1. 创建 Web Service

1. 访问 https://render.com
2. 点击 "New" → "Web Service"
3. 连接 GitHub 仓库
4. 选择 `china-travel-guide` 仓库

#### 2. 配置服务

- **Name**: china-travel-guide-api
- **Root Directory**: backend
- **Environment**: Node
- **Build Command**: `npm install`
- **Start Command**: `node server.js`
- **Instance Type**: Free

#### 3. 添加环境变量

在 "Environment Variables" 部分：

```
NODE_ENV=production
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/china_travel_guide?retryWrites=true&w=majority
JWT_SECRET=your_very_secure_random_string_here
CORS_ORIGIN=https://your-frontend-url.vercel.app
```

#### 4. 部署

1. 点击 "Create Web Service"
2. 等待部署完成
3. 获取 URL：`https://china-travel-guide-api.onrender.com`

---

## 第三步：部署前端

### 选项 A：使用 Vercel（推荐）

#### 1. 导入项目

1. 访问 https://vercel.com
2. 点击 "Add New" → "Project"
3. 选择 GitHub 仓库 `china-travel-guide`

#### 2. 配置项目

- **Framework Preset**: Vue.js
- **Root Directory**: `frontend`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

#### 3. 添加环境变量

在 "Environment Variables" 部分：

```
VITE_API_URL=https://your-backend-url/api
```

例如：
```
VITE_API_URL=https://china-travel-api.up.railway.app/api
```

#### 4. 部署

1. 点击 "Deploy"
2. 等待构建完成
3. 获取前端 URL：`https://china-travel-guide.vercel.app`

#### 5. 更新后端 CORS

回到后端平台，更新 `CORS_ORIGIN` 环境变量：

```
CORS_ORIGIN=https://china-travel-guide.vercel.app
```

---

### 选项 B：使用 Netlify

#### 1. 创建站点

1. 访问 https://netlify.com
2. 点击 "Add new site" → "Import an existing project"
3. 选择 GitHub 仓库

#### 2. 配置构建

- **Base directory**: `frontend`
- **Build command**: `npm run build`
- **Publish directory**: `frontend/dist`

#### 3. 环境变量

在 "Site settings" → "Environment variables"：

```
VITE_API_URL=https://your-backend-url/api
```

#### 4. 部署

点击 "Deploy site"

---

## 第四步：配置自定义域名（可选）

### 在 Vercel 配置域名

1. 进入项目 → "Settings" → "Domains"
2. 添加您的域名，例如：`www.yourdomain.com`
3. 按照提示在域名服务商处添加 DNS 记录

### 在 Railway 配置域名

1. 进入项目 → "Settings" → "Domains"
2. 添加自定义域名，例如：`api.yourdomain.com`
3. 配置 DNS CNAME 记录

---

## 第五步：验证部署

### 1. 检查后端 API

访问以下端点：

- 健康检查：`https://your-api-url/api/health`
- 指南列表：`https://your-api-url/api/guides`
- 旅游景点：`https://your-api-url/api/travel`
- 支付指南：`https://your-api-url/api/payment`
- 交通指南：`https://your-api-url/api/transport`

### 2. 检查前端

1. 访问前端 URL
2. 测试语言切换
3. 测试各个功能模块
4. 检查浏览器控制台是否有错误

### 3. 测试完整流程

1. 注册用户账号
2. 登录系统
3. 浏览各个模块
4. 检查数据是否正确加载

---

## 环境变量总结

### 后端环境变量

| 变量名 | 说明 | 示例 |
|--------|------|------|
| NODE_ENV | 运行环境 | production |
| PORT | 端口号 | 3000 |
| MONGODB_URI | MongoDB 连接字符串 | mongodb+srv://... |
| JWT_SECRET | JWT 密钥 | 随机字符串 |
| JWT_EXPIRES_IN | Token 过期时间 | 7d |
| CORS_ORIGIN | 前端域名 | https://your-frontend.vercel.app |

### 前端环境变量

| 变量名 | 说明 | 示例 |
|--------|------|------|
| VITE_API_URL | 后端 API 地址 | https://your-api.railway.app/api |

---

## 常见问题

### 1. CORS 错误

**问题**：前端访问后端 API 时出现 CORS 错误

**解决方案**：
1. 检查后端 `CORS_ORIGIN` 环境变量是否正确
2. 确保包含完整的 URL（包括 `https://`）
3. 不要在末尾添加斜杠 `/`

### 2. 数据库连接失败

**问题**：后端无法连接 MongoDB

**解决方案**：
1. 检查 MongoDB Atlas 网络访问是否允许所有 IP
2. 验证连接字符串中的用户名和密码
3. 确保数据库名称正确

### 3. 前端无法获取数据

**问题**：前端页面加载但无数据

**解决方案**：
1. 检查 `VITE_API_URL` 是否正确
2. 确认后端 API 是否正常运行
3. 检查浏览器控制台的网络请求

### 4. 种子数据未导入

**问题**：数据库为空

**解决方案**：
使用 Railway CLI 或本地连接远程数据库运行：
```bash
npm run seed
```

### 5. 部署后样式异常

**问题**：前端样式加载失败

**解决方案**：
1. 检查 Vercel/Netlify 构建日志
2. 确认 `dist` 目录是否正确生成
3. 清除浏览器缓存重新加载

---

## 性能优化建议

### 1. 启用 CDN

- Vercel 和 Netlify 默认启用 CDN
- Railway 和 Render 也提供全球 CDN

### 2. 数据库优化

- MongoDB Atlas 免费套餐有 512MB 限制
- 添加数据库索引提高查询速度
- 考虑使用 MongoDB Atlas 的性能监控

### 3. API 缓存

考虑添加 Redis 缓存：
- 使用 Railway 的 Redis 服务
- 缓存热门景点和指南数据

### 4. 图片优化

- 使用 CDN 托管图片
- 压缩图片大小
- 使用 WebP 格式

---

## 监控和日志

### Railway 监控

- 查看 "Deployments" 了解部署历史
- 点击 "Logs" 查看实时日志
- 设置 "Health Checks" 监控服务状态

### Vercel 监控

- 查看 "Deployments" 了解构建状态
- 使用 "Analytics" 了解访问情况
- 检查 "Functions" 日志

### MongoDB Atlas 监控

- 查看 "Metrics" 了解数据库性能
- 设置 "Alerts" 接收异常通知
- 使用 "Performance Advisor" 优化查询

---

## 自动部署

### GitHub 自动部署

连接 GitHub 后，每次推送到主分支都会自动部署：

```bash
# 修改代码
git add .
git commit -m "Update feature"
git push origin main

# Vercel 和 Railway 会自动检测并重新部署
```

### 分支预览

- Vercel：每个 PR 都会创建预览链接
- Railway：可以为不同分支创建独立环境

---

## 成本估算

### 免费套餐

- **MongoDB Atlas**: 免费 512MB 存储
- **Railway**: $5/月免费额度（足够小型应用）
- **Vercel**: 免费套餐（个人项目）
- **总计**: 完全免费

### 生产环境

如果需要更好的性能：
- MongoDB Atlas: $9/月起
- Railway: $20/月起
- 域名: $10-15/年

---

## 下一步

1. ✅ 部署完成
2. 📊 设置监控和告警
3. 🔒 配置自定义域名和 SSL
4. 📈 根据访问量调整资源
5. 🔄 设置数据库备份

---

## 获取帮助

- **Railway 文档**: https://docs.railway.app
- **Vercel 文档**: https://vercel.com/docs
- **MongoDB Atlas 文档**: https://docs.atlas.mongodb.com
- **项目 GitHub Issues**: 在您的仓库中提交问题

祝您部署顺利！🚀
