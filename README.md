# China Travel Guide - 外国游客适应中国网站

A comprehensive web application designed to help foreign tourists adapt to life in China, featuring practical guides, travel tips, payment assistance, and navigation support.

## Features

- **Practical Guides**: Essential information about Chinese customs, language basics, and daily life tips
- **Travel Guides**: Tourist attractions, itinerary planning, and ticket booking assistance
- **Payment Help**: WeChat Pay, Alipay usage guides, banking information, and currency exchange
- **Transportation & Navigation**: Maps, routes, taxi guides, and public transportation information
- **Multi-language Support**: English, Chinese, Japanese, Korean, French, German, and more

## Tech Stack

### Frontend
- Vue.js 3 (Composition API)
- Vue Router 4
- Pinia (State Management)
- Vue I18n (Internationalization)
- Axios (HTTP Client)
- Element Plus (UI Components)

### Backend
- Node.js
- Express.js
- MongoDB / MySQL (Database)
- JWT (Authentication)
- RESTful API

## Project Structure

```
china-travel-guide/
├── frontend/          # Vue.js frontend application
│   ├── src/
│   │   ├── views/     # Page components
│   │   ├── components/# Reusable components
│   │   ├── router/    # Vue Router configuration
│   │   ├── store/     # Pinia stores
│   │   ├── i18n/      # Internationalization files
│   │   ├── api/       # API service functions
│   │   └── assets/    # Static assets
│   └── package.json
├── backend/           # Node.js backend API
│   ├── routes/        # API routes
│   ├── models/        # Database models
│   ├── middleware/    # Express middleware
│   ├── config/        # Configuration files
│   └── package.json
└── docs/              # Documentation
    ├── API.md         # API documentation
    ├── DEPLOYMENT.md  # Deployment guide
    └── CONTRIBUTING.md# Contribution guidelines
```

## Quick Start

### Prerequisites
- Node.js 16+
- npm or yarn
- MongoDB 4+ or MySQL 8+

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd china-travel-guide
```

2. Setup Backend:
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your database credentials
```

3. Setup Frontend:
```bash
cd ../frontend
npm install
```

4. Start MongoDB:
```bash
# On macOS/Linux
mongod

# On Windows
net start MongoDB
```

5. Seed Database (first time only):
```bash
cd ../backend
npm run seed
```

6. Start development servers:

Backend:
```bash
cd backend
npm run dev
```

Frontend (in a new terminal):
```bash
cd frontend
npm run dev
```

7. Access the application:
- Frontend: http://localhost:5173
- Backend API: http://localhost:3000
- API Health Check: http://localhost:3000/api/health

## Deployment

### Quick Deploy (5 minutes)

Deploy to cloud platforms for free:

- **Database**: MongoDB Atlas (Free 512MB)
- **Backend**: Railway or Render (Free tier)
- **Frontend**: Vercel or Netlify (Free tier)

See [Quick Deploy Guide](docs/QUICK_DEPLOY.md) for step-by-step instructions.

### Deployment Options

1. **Platform Hosting** (Recommended): [PLATFORM_DEPLOYMENT.md](docs/PLATFORM_DEPLOYMENT.md)
   - Vercel + Railway + MongoDB Atlas
   - Netlify + Render + MongoDB Atlas

2. **Cloud Server**: [DEPLOYMENT.md](docs/DEPLOYMENT.md)
   - AWS, Alibaba Cloud, Tencent Cloud
   - Full control over server

3. **Docker**: Docker configuration included
   - Easy to deploy and scale

### Deployment Checklist

Use [DEPLOYMENT_CHECKLIST.md](docs/DEPLOYMENT_CHECKLIST.md) to track your deployment progress.

## Documentation

- [Quick Start Guide](docs/QUICKSTART.md) - Get started in 5 minutes
- [API Documentation](docs/API.md) - Complete API reference
- [Quick Deploy Guide](docs/QUICK_DEPLOY.md) - Deploy to cloud in 5 minutes
- [Platform Deployment](docs/PLATFORM_DEPLOYMENT.md) - Detailed platform hosting guide
- [Deployment Checklist](docs/DEPLOYMENT_CHECKLIST.md) - Track deployment progress

## Contributing

See [CONTRIBUTING.md](docs/CONTRIBUTING.md) for contribution guidelines.

## License

MIT License

## Authors

Created for helping foreign tourists adapt to life in China.
