#!/bin/bash

echo "🚀 China Travel Guide - 部署助手"
echo "=================================="
echo ""

# 检查 Git 是否安装
if ! command -v git &> /dev/null; then
    echo "❌ Git 未安装，请先安装 Git"
    exit 1
fi

echo "✓ Git 已安装"
echo ""

# 检查是否已初始化 Git 仓库
if [ ! -d .git ]; then
    echo "📦 初始化 Git 仓库..."
    git init
    echo "✓ Git 仓库已初始化"
else
    echo "✓ Git 仓库已存在"
fi

echo ""
echo "📝 检查文件..."

# 检查必要文件
files=(
    "README.md"
    "backend/server.js"
    "backend/package.json"
    "frontend/package.json"
    "frontend/src/main.js"
)

all_files_exist=true
for file in "${files[@]}"; do
    if [ ! -f "$file" ]; then
        echo "❌ 文件不存在: $file"
        all_files_exist=false
    fi
done

if [ "$all_files_exist" = true ]; then
    echo "✓ 所有必要文件都存在"
else
    echo "❌ 某些文件缺失，请检查项目结构"
    exit 1
fi

echo ""
echo "📋 部署步骤："
echo ""
echo "1️⃣  数据库设置 (MongoDB Atlas)"
echo "   - 访问: https://www.mongodb.com/cloud/atlas"
echo "   - 创建免费集群"
echo "   - 获取连接字符串"
echo ""
echo "2️⃣  后端部署 (Railway 或 Render)"
echo "   Railway: https://railway.app"
echo "   Render: https://render.com"
echo "   - 连接 GitHub 仓库"
echo "   - 设置 Root Directory: backend"
echo "   - 添加环境变量"
echo ""
echo "3️⃣  前端部署 (Vercel 或 Netlify)"
echo "   Vercel: https://vercel.com"
echo "   Netlify: https://netlify.com"
echo "   - 连接 GitHub 仓库"
echo "   - 设置 Root Directory: frontend"
echo "   - 添加环境变量 VITE_API_URL"
echo ""
echo "4️⃣  导入种子数据"
echo "   - 使用 Railway CLI 或本地连接远程数据库"
echo "   - 运行: npm run seed"
echo ""

# 询问是否要提交到 GitHub
echo ""
read -p "是否要将代码提交到 GitHub？(y/n) " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo ""
    echo "📦 准备提交代码..."

    # 添加所有文件
    git add .

    # 提交
    read -p "请输入提交信息 (默认: 'Initial commit'): " commit_message
    commit_message=${commit_message:-"Initial commit"}

    git commit -m "$commit_message"

    echo ""
    echo "✓ 代码已提交"
    echo ""

    # 询问 GitHub 仓库 URL
    echo "请按照以下步骤操作："
    echo "1. 访问 https://github.com/new 创建新仓库"
    echo "2. 不要初始化 README、.gitignore 或 license"
    echo "3. 复制仓库 URL"
    echo ""
    read -p "请输入 GitHub 仓库 URL (例如: https://github.com/username/china-travel-guide.git): " repo_url

    if [ ! -z "$repo_url" ]; then
        git remote add origin "$repo_url"
        git branch -M main
        git push -u origin main

        echo ""
        echo "✅ 代码已推送到 GitHub！"
        echo ""
        echo "🎉 下一步："
        echo "1. 访问 Railway 或 Render 部署后端"
        echo "2. 访问 Vercel 或 Netlify 部署前端"
        echo "3. 详细步骤请查看: docs/PLATFORM_DEPLOYMENT.md"
        echo "4. 使用检查清单: docs/DEPLOYMENT_CHECKLIST.md"
    fi
else
    echo ""
    echo "📖 详细部署文档:"
    echo "   - 平台部署指南: docs/PLATFORM_DEPLOYMENT.md"
    echo "   - 部署检查清单: docs/DEPLOYMENT_CHECKLIST.md"
    echo "   - API 文档: docs/API.md"
    echo ""
    echo "祝您部署顺利！🚀"
fi
