# Deployment Guide

This guide covers deploying the China Travel Guide application to production.

## Prerequisites

- Node.js 16+
- MongoDB 4+ or MySQL 8+
- PM2 (for Node.js process management)
- Nginx (for reverse proxy)
- SSL certificate (for HTTPS)

## Backend Deployment

### 1. Prepare Server

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt update
sudo apt install -y mongodb-org

# Install PM2
sudo npm install -g pm2

# Install Nginx
sudo apt install -y nginx
```

### 2. Clone and Setup Backend

```bash
# Clone repository
git clone <your-repo-url>
cd china-travel-guide/backend

# Install dependencies
npm install --production

# Copy environment file
cp .env.example .env

# Edit environment variables
nano .env
```

**Update `.env` for production:**
```env
PORT=3000
NODE_ENV=production
MONGODB_URI=mongodb://localhost:27017/china_travel_guide
JWT_SECRET=your_very_secure_jwt_secret_key_here
JWT_EXPIRES_IN=7d
CORS_ORIGIN=https://your-domain.com
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### 3. Start Backend with PM2

```bash
# Start application
pm2 start server.js --name "china-travel-api"

# Save PM2 configuration
pm2 save

# Setup PM2 to start on boot
pm2 startup
```

### 4. Configure Nginx

Create Nginx configuration:

```bash
sudo nano /etc/nginx/sites-available/china-travel-api
```

**Add the following:**
```nginx
server {
    listen 80;
    server_name api.your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/china-travel-api /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 5. Setup SSL with Let's Encrypt

```bash
# Install Certbot
sudo apt install -y certbot python3-certbot-nginx

# Obtain SSL certificate
sudo certbot --nginx -d api.your-domain.com

# Auto-renewal
sudo certbot renew --dry-run
```

## Frontend Deployment

### 1. Build Frontend

```bash
cd ../frontend

# Install dependencies
npm install

# Build for production
npm run build
```

### 2. Deploy Frontend

**Option A: Nginx Static Hosting**

```bash
# Copy build files
sudo mkdir -p /var/www/china-travel-guide
sudo cp -r dist/* /var/www/china-travel-guide/
```

Create Nginx configuration:
```bash
sudo nano /etc/nginx/sites-available/china-travel-guide
```

**Add the following:**
```nginx
server {
    listen 80;
    server_name your-domain.com www.your-domain.com;

    root /var/www/china-travel-guide;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # API proxy
    location /api {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable the site:
```bash
sudo ln -s /etc/nginx/sites-available/china-travel-guide /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

**Option B: Deploy to Vercel/Netlify**

1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set output directory: `dist`
4. Set environment variables

### 3. Setup SSL for Frontend

```bash
sudo certbot --nginx -d your-domain.com -d www.your-domain.com
```

## Database Setup

### MongoDB

```bash
# Start MongoDB
sudo systemctl start mongod
sudo systemctl enable mongod

# Create database and user
mongo
> use china_travel_guide
> db.createUser({
    user: "admin",
    pwd: "secure_password",
    roles: ["readWrite"]
  })
> exit
```

### Seed Initial Data

```bash
# Import sample data
mongoimport --db china_travel_guide --collection guides --file ./seed/guides.json
mongoimport --db china_travel_guide --collection travels --file ./seed/travels.json
mongoimport --db china_travel_guide --collection payments --file ./seed/payments.json
mongoimport --db china_travel_guide --collection transports --file ./seed/transports.json
```

## Monitoring and Logs

### PM2 Monitoring

```bash
# View logs
pm2 logs china-travel-api

# Monitor
pm2 monit

# View status
pm2 status
```

### Nginx Logs

```bash
# Access logs
sudo tail -f /var/log/nginx/access.log

# Error logs
sudo tail -f /var/log/nginx/error.log
```

### MongoDB Logs

```bash
sudo tail -f /var/log/mongodb/mongod.log
```

## Backup Strategy

### Database Backup

```bash
# Create backup script
nano ~/backup-mongodb.sh
```

```bash
#!/bin/bash
BACKUP_DIR="/backup/mongodb"
DATE=$(date +%Y%m%d_%H%M%S)
mkdir -p $BACKUP_DIR
mongodump --db china_travel_guide --out $BACKUP_DIR/$DATE
# Keep only last 7 days
find $BACKUP_DIR -type d -mtime +7 -exec rm -rf {} +
```

```bash
chmod +x ~/backup-mongodb.sh

# Add to crontab (daily backup at 2 AM)
crontab -e
0 2 * * * /home/ubuntu/backup-mongodb.sh
```

## Security Checklist

- [ ] Change default SSH port
- [ ] Disable root login
- [ ] Setup firewall (UFW)
- [ ] Enable HTTPS
- [ ] Set secure JWT secret
- [ ] Configure rate limiting
- [ ] Setup MongoDB authentication
- [ ] Regular security updates
- [ ] Enable fail2ban

## Performance Optimization

### Backend

- Enable gzip compression
- Implement caching (Redis)
- Use CDN for static assets
- Optimize database queries
- Enable HTTP/2

### Frontend

- Code splitting
- Lazy loading
- Image optimization
- Service worker for caching
- Minification

## Troubleshooting

### Common Issues

**1. Port already in use:**
```bash
lsof -i :3000
kill -9 <PID>
```

**2. MongoDB connection failed:**
```bash
sudo systemctl status mongod
sudo systemctl restart mongod
```

**3. Nginx 502 Bad Gateway:**
- Check if backend is running: `pm2 status`
- Check Nginx logs: `sudo tail -f /var/log/nginx/error.log`

**4. SSL certificate issues:**
```bash
sudo certbot renew --force-renewal
```

## Scaling

### Horizontal Scaling

- Use load balancer
- Deploy multiple backend instances
- Use MongoDB replica set
- Implement Redis for session storage

### Vertical Scaling

- Increase server resources
- Optimize database queries
- Enable caching

## Support

For issues and questions, please create an issue in the GitHub repository.
