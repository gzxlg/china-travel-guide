# 部署检查清单

使用此清单跟踪您的部署进度。

## 📋 部署前准备

- [ ] 创建 GitHub 账号
- [ ] 创建 MongoDB Atlas 账号
- [ ] 创建 Railway 或 Render 账号
- [ ] 创建 Vercel 或 Netlify 账号
- [ ] 准备好域名（可选）

---

## 🗄️ 数据库设置 (MongoDB Atlas)

- [ ] 创建 MongoDB Atlas 账号
- [ ] 创建免费集群 (M0 Sandbox)
- [ ] 选择地区（推荐：Singapore 或 Hong Kong）
- [ ] 创建数据库用户
  - 用户名: ____________
  - 密码: ____________
- [ ] 配置网络访问 (允许 0.0.0.0/0)
- [ ] 获取连接字符串
  - 连接字符串: `mongodb+srv://...`

---

## 🔧 后端部署 (Railway/Render)

### Railway

- [ ] 连接 GitHub 仓库
- [ ] 设置 Root Directory 为 `backend`
- [ ] 添加环境变量:
  - [ ] NODE_ENV=production
  - [ ] MONGODB_URI=<your-mongodb-connection-string>
  - [ ] JWT_SECRET=<random-string>
  - [ ] CORS_ORIGIN=<frontend-url>
- [ ] 部署成功
- [ ] 获取后端 URL: ____________
- [ ] 测试 `/api/health` 端点

### Render

- [ ] 创建 Web Service
- [ ] 连接 GitHub 仓库
- [ ] 设置 Root Directory 为 `backend`
- [ ] 配置构建命令: `npm install`
- [ ] 配置启动命令: `node server.js`
- [ ] 添加环境变量
- [ ] 部署成功
- [ ] 获取后端 URL: ____________

---

## 🎨 前端部署 (Vercel/Netlify)

### Vercel

- [ ] 导入 GitHub 项目
- [ ] 设置 Root Directory 为 `frontend`
- [ ] Framework 选择 Vue.js
- [ ] 添加环境变量:
  - [ ] VITE_API_URL=<backend-url>/api
- [ ] 部署成功
- [ ] 获取前端 URL: ____________
- [ ] 更新后端 CORS_ORIGIN 环境变量

### Netlify

- [ ] 导入 GitHub 项目
- [ ] 设置 Base directory 为 `frontend`
- [ ] 配置构建命令: `npm run build`
- [ ] 配置发布目录: `frontend/dist`
- [ ] 添加环境变量
- [ ] 部署成功
- [ ] 获取前端 URL: ____________

---

## 🌱 数据导入

- [ ] 安装 Railway CLI (如果使用 Railway)
  ```bash
  npm install -g @railway/cli
  ```
- [ ] 连接项目
  ```bash
  railway login
  railway link
  ```
- [ ] 运行种子脚本
  ```bash
  cd backend
  railway run npm run seed
  ```
- [ ] 验证数据已导入
  - [ ] 访问 `/api/guides` 查看指南数据
  - [ ] 访问 `/api/travel` 查看旅游数据
  - [ ] 访问 `/api/payment` 查看支付数据
  - [ ] 访问 `/api/transport` 查看交通数据

---

## ✅ 功能测试

### 后端 API 测试

- [ ] GET `/api/health` - 健康检查
- [ ] GET `/api/guides` - 获取指南列表
- [ ] GET `/api/travel` - 获取旅游景点
- [ ] GET `/api/payment` - 获取支付指南
- [ ] GET `/api/transport` - 获取交通指南
- [ ] POST `/api/auth/register` - 用户注册
- [ ] POST `/api/auth/login` - 用户登录

### 前端功能测试

- [ ] 首页加载正常
- [ ] 语言切换功能正常
- [ ] 实用指南页面正常
- [ ] 旅游攻略页面正常
- [ ] 支付帮助页面正常
- [ ] 交通导航页面正常
- [ ] 用户注册功能正常
- [ ] 用户登录功能正常
- [ ] 个人中心页面正常

---

## 🌐 自定义域名（可选）

### 前端域名

- [ ] 在 Vercel/Netlify 添加自定义域名
- [ ] 域名: ____________
- [ ] 配置 DNS 记录
- [ ] SSL 证书自动配置
- [ ] 更新后端 CORS_ORIGIN

### 后端域名

- [ ] 在 Railway/Render 添加自定义域名
- [ ] 域名: ____________
- [ ] 配置 DNS 记录
- [ ] 更新前端 VITE_API_URL

---

## 📊 监控设置

- [ ] 设置 MongoDB Atlas 告警
- [ ] 查看 Railway/Render 日志
- [ ] 查看 Vercel/Netlify Analytics
- [ ] 设置正常运行时间监控（可选）

---

## 🔒 安全检查

- [ ] JWT_SECRET 使用强随机字符串
- [ ] MongoDB 用户密码足够复杂
- [ ] CORS_ORIGIN 设置正确
- [ ] 敏感信息未提交到 Git
- [ ] 环境变量配置正确

---

## 📝 重要信息记录

### URL 信息

- **前端 URL**: ____________
- **后端 URL**: ____________
- **API 健康检查**: ____________/api/health

### 数据库信息

- **MongoDB Atlas 项目**: ____________
- **集群名称**: ____________
- **数据库用户名**: ____________
- **数据库名称**: china_travel_guide

### 平台信息

- **GitHub 仓库**: ____________
- **Railway/Render 项目**: ____________
- **Vercel/Netlify 项目**: ____________

---

## 🚀 部署完成

恭喜！如果所有检查项都已完成，您的应用已成功部署！

### 下一步建议

1. 分享您的网站链接
2. 收集用户反馈
3. 监控应用性能
4. 根据需求调整资源
5. 定期更新内容

---

## 🆘 遇到问题？

### 常见问题排查

1. **CORS 错误**
   - 检查后端 CORS_ORIGIN 设置
   - 确保前端 URL 正确

2. **数据库连接失败**
   - 检查 MongoDB Atlas 网络设置
   - 验证连接字符串

3. **前端无数据**
   - 检查 VITE_API_URL 设置
   - 确认种子数据已导入

4. **部署失败**
   - 查看平台构建日志
   - 检查 package.json 依赖

### 获取帮助

- 查看详细文档: `docs/PLATFORM_DEPLOYMENT.md`
- 检查平台官方文档
- 在 GitHub 提交 Issue
