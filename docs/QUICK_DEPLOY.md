# 快速部署指南

5 分钟快速部署您的 China Travel Guide 应用！

## 🎯 部署架构

```
GitHub → MongoDB Atlas (数据库) → Railway/Render (后端) → Vercel (前端)
```

## ⚡ 快速开始

### 步骤 1: 推送代码到 GitHub

```bash
# 运行部署助手脚本
chmod +x deploy.sh
./deploy.sh

# 或手动操作
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR_USERNAME/china-travel-guide.git
git push -u origin main
```

### 步骤 2: 创建 MongoDB 数据库

1. 访问 https://www.mongodb.com/cloud/atlas
2. 注册并创建免费集群
3. 创建数据库用户
4. 允许所有 IP 访问 (0.0.0.0/0)
5. 获取连接字符串

**连接字符串格式**:
```
mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/china_travel_guide?retryWrites=true&w=majority
```

### 步骤 3: 部署后端到 Railway

1. 访问 https://railway.app
2. 点击 "Start a New Project" → "Deploy from GitHub repo"
3. 选择您的仓库
4. 设置 Root Directory: `backend`
5. 添加环境变量:

```
NODE_ENV=production
MONGODB_URI=<your-mongodb-connection-string>
JWT_SECRET=<random-string>
CORS_ORIGIN=https://your-frontend-url.vercel.app
```

6. 点击 Deploy
7. 获取后端 URL (例如: `https://china-travel-api.up.railway.app`)

### 步骤 4: 部署前端到 Vercel

1. 访问 https://vercel.com
2. 点击 "Add New" → "Project"
3. 选择您的 GitHub 仓库
4. 设置 Root Directory: `frontend`
5. Framework: Vue.js
6. 添加环境变量:

```
VITE_API_URL=https://your-backend-url/api
```

7. 点击 Deploy
8. 获取前端 URL

### 步骤 5: 更新后端 CORS

回到 Railway，更新 `CORS_ORIGIN` 环境变量为您的 Vercel URL。

### 步骤 6: 导入种子数据

```bash
# 安装 Railway CLI
npm install -g @railway/cli

# 登录
railway login

# 连接项目
railway link

# 运行种子脚本
cd backend
railway run npm run seed
```

### 步骤 7: 验证部署

- 访问前端 URL
- 测试各个功能
- 检查数据是否正确加载

## 🎉 完成！

您的应用已成功部署！

- **前端**: https://your-app.vercel.app
- **后端**: https://your-api.railway.app/api
- **健康检查**: https://your-api.railway.app/api/health

## 📚 详细文档

- [完整部署指南](./PLATFORM_DEPLOYMENT.md)
- [部署检查清单](./DEPLOYMENT_CHECKLIST.md)
- [API 文档](./API.md)

## 🆘 遇到问题？

### 常见问题

**Q: CORS 错误**
A: 检查后端 `CORS_ORIGIN` 是否设置为前端 URL

**Q: 数据库连接失败**
A: 检查 MongoDB Atlas 是否允许所有 IP 访问

**Q: 前端无数据**
A: 确认种子数据已导入，检查 `VITE_API_URL` 设置

### 获取帮助

- 查看详细文档: `docs/PLATFORM_DEPLOYMENT.md`
- 使用检查清单: `docs/DEPLOYMENT_CHECKLIST.md`
- 在 GitHub 提交 Issue

---

祝您部署顺利！🚀
