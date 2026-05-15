# API Documentation

## Base URL

```
Development: http://localhost:3000/api
Production: https://your-domain.com/api
```

## Authentication

All protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

## Endpoints

### Authentication

#### Register User

```
POST /auth/register
```

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "language": "en"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user_id",
    "email": "john@example.com",
    "name": "John Doe",
    "language": "en"
  }
}
```

#### Login

```
POST /auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user_id",
    "email": "john@example.com",
    "name": "John Doe",
    "language": "en"
  }
}
```

#### Get Current User

```
GET /auth/me
```

**Headers:** `Authorization: Bearer <token>`

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "user_id",
    "email": "john@example.com",
    "name": "John Doe",
    "language": "en"
  }
}
```

---

### Guides

#### Get All Guides

```
GET /guides
```

**Query Parameters:**
- `category` (optional): Filter by category (language, culture, food, etiquette, daily-life, emergency)
- `lang` (optional): Language code (default: en)
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "guide_id",
      "title": {
        "en": "Guide Title",
        "zh": "指南标题"
      },
      "content": {
        "en": "Guide content...",
        "zh": "指南内容..."
      },
      "category": "language",
      "icon": "info"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

#### Get Guide by ID

```
GET /guides/:id
```

**Query Parameters:**
- `lang` (optional): Language code (default: en)

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "guide_id",
    "title": {
      "en": "Guide Title"
    },
    "content": {
      "en": "Full guide content..."
    },
    "category": "language",
    "icon": "info",
    "tips": {
      "en": ["Tip 1", "Tip 2"]
    }
  }
}
```

---

### Travel Destinations

#### Get All Destinations

```
GET /travel
```

**Query Parameters:**
- `city` (optional): Filter by city
- `category` (optional): Filter by category
- `lang` (optional): Language code (default: en)
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "destination_id",
      "name": {
        "en": "Great Wall",
        "zh": "长城"
      },
      "description": {
        "en": "Description...",
        "zh": "描述..."
      },
      "city": "beijing",
      "category": "attraction",
      "images": [
        {
          "url": "https://example.com/image.jpg",
          "caption": "Great Wall"
        }
      ],
      "rating": 4.8,
      "price": 40
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 100,
    "pages": 10
  }
}
```

#### Get Destination by ID

```
GET /travel/:id
```

**Query Parameters:**
- `lang` (optional): Language code (default: en)

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "destination_id",
    "name": {
      "en": "Great Wall"
    },
    "description": {
      "en": "Full description..."
    },
    "city": "beijing",
    "category": "attraction",
    "images": [...],
    "rating": 4.8,
    "price": 40,
    "address": {
      "en": "Address..."
    },
    "openingHours": {
      "weekdays": "8:00 AM - 5:00 PM",
      "weekends": "8:00 AM - 6:00 PM"
    },
    "tips": {
      "en": ["Tip 1", "Tip 2"]
    }
  }
}
```

#### Search Destinations

```
GET /travel/search/:query
```

**Query Parameters:**
- `lang` (optional): Language code (default: en)

**Response:**
```json
{
  "success": true,
  "count": 5,
  "data": [...]
}
```

#### Get Popular Destinations

```
GET /travel/popular/list
```

**Query Parameters:**
- `lang` (optional): Language code (default: en)
- `limit` (optional): Number of items (default: 10)

---

### Payment Guides

#### Get All Payment Guides

```
GET /payment
```

**Query Parameters:**
- `type` (optional): Filter by type (wechat, alipay, bank, cash, card)
- `lang` (optional): Language code (default: en)

**Response:**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "_id": "payment_id",
      "title": {
        "en": "WeChat Pay Guide",
        "zh": "微信支付指南"
      },
      "content": {
        "en": "Content...",
        "zh": "内容..."
      },
      "type": "wechat",
      "icon": "payment",
      "steps": {
        "en": ["Step 1", "Step 2"]
      }
    }
  ]
}
```

#### Get Payment Guide by ID

```
GET /payment/:id
```

---

### Transport Guides

#### Get All Transport Guides

```
GET /transport
```

**Query Parameters:**
- `city` (optional): Filter by city
- `type` (optional): Filter by type (subway, bus, taxi, train, plane, bike)
- `lang` (optional): Language code (default: en)

**Response:**
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "_id": "transport_id",
      "title": {
        "en": "Beijing Subway Guide",
        "zh": "北京地铁指南"
      },
      "description": {
        "en": "Description...",
        "zh": "描述..."
      },
      "type": "subway",
      "city": "beijing",
      "icon": "directions"
    }
  ]
}
```

#### Get Transport Guide by ID

```
GET /transport/:id
```

#### Get Transport by City

```
GET /transport/city/:city
```

---

## Error Responses

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error message"
}
```

**Common HTTP Status Codes:**
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Rate Limiting

API requests are limited to 100 requests per 15 minutes per IP address.

## CORS

CORS is enabled for the frontend origin specified in the environment variables.
