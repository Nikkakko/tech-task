# NestJS Microservices with RabbitMQ

> A production-ready microservices architecture demonstrating JWT authentication using NestJS, RabbitMQ, and Docker.

![NestJS](https://img.shields.io/badge/NestJS-E0234E?style=for-the-badge&logo=nestjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![RabbitMQ](https://img.shields.io/badge/RabbitMQ-FF6600?style=for-the-badge&logo=rabbitmq&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-2496ED?style=for-the-badge&logo=docker&logoColor=white)

## 🏗️ Architecture

```
┌──────────────────┐         ┌──────────────────┐
│   Web Gateway    │────────►│   JWT Service    │
│   (REST API)     │         │   (Microservice) │
│   Port: 3001     │  RabbitMQ   (Auth Logic)   │
└──────────────────┘         └──────────────────┘
         │                            │
         └──────────┬─────────────────┘
                    │
            ┌───────▼────────┐
            │   RabbitMQ     │
            │ Message Broker │
            │   Port: 5672   │
            └────────────────┘
```

**Communication Flow:**

1. Client sends HTTP request to Web Gateway
2. Web Gateway sends RPC message to JWT Service via RabbitMQ
3. JWT Service processes request (sign/decode JWT)
4. JWT Service sends response back via RabbitMQ
5. Web Gateway returns HTTP response to Client

## 🚀 Technologies

| Category             | Technology              | Purpose                                           |
| -------------------- | ----------------------- | ------------------------------------------------- |
| **Framework**        | NestJS 10               | Modern Node.js framework with TypeScript support  |
| **Language**         | TypeScript 5            | Type-safe JavaScript with latest features         |
| **Message Queue**    | RabbitMQ 3              | Inter-service communication and RPC pattern       |
| **Authentication**   | JWT                     | Token-based authentication with 1-hour expiration |
| **Containerization** | Docker & Docker Compose | Consistent development and deployment environment |
| **Monorepo**         | Turborepo               | Efficient build system for multiple applications  |
| **Validation**       | class-validator         | DTO validation and data integrity                 |
| **Reactive**         | RxJS 7                  | Reactive programming for async operations         |

## ⚡ Quick Start

### Prerequisites

- **Docker Desktop** (Required)
- **Node.js 18+** (Optional, for local development)

### 🐳 Run with Docker (Recommended)

```bash
# Clone the repository
git clone <your-repo-url>
cd tech-task

# Start all services with one command
docker-compose up --build

# Or run in detached mode (background)
docker-compose up --build -d
```

**That's it!** All services will start automatically:

- ✅ RabbitMQ (with management UI)
- ✅ JWT Service (microservice)
- ✅ Web Gateway (REST API)

### 🌐 Access Points

- **API Endpoint**: http://localhost:3001
- **RabbitMQ Management UI**: http://localhost:15672
  - Username: `guest`
  - Password: `guest`

### 💻 Local Development (Optional)

```bash
# Install dependencies
npm install

# Build shared package
cd packages/shared
npm run build
cd ../..

# Start services (requires local RabbitMQ installation)
npm run dev
```

## 📡 API Documentation

### 1. Create JWT Token

**Endpoint:** `POST /auth/sign-user`

**Request:**

```bash
curl -X POST http://localhost:3001/auth/sign-user \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john.doe@example.com",
    "username": "johndoe",
    "userId": "12345"
  }'
```

**Request Body:**

```json
{
  "email": "user@example.com", // Required: Valid email format
  "username": "johndoe", // Required: Min 3 characters
  "userId": "12345" // Required: User identifier
}
```

**Response (200 OK):**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxMjM0NSIsImVtYWlsIjoiam9obi5kb2VAZXhhbXBsZS5jb20iLCJ1c2VybmFtZSI6ImpvaG5kb2UiLCJpYXQiOjE3MzIyMDAwMDAsImV4cCI6MTczMjIwMzYwMH0.xxx"
}
```

**Validation Errors (400 Bad Request):**

```json
{
  "statusCode": 400,
  "message": [
    "email must be an email",
    "username must be longer than or equal to 3 characters"
  ],
  "error": "Bad Request"
}
```

---

### 2. Decode/Validate JWT Token

**Endpoint:** `POST /auth/decode-token`

**Request:**

```bash
curl -X POST http://localhost:3001/auth/decode-token \
  -H "Content-Type: application/json" \
  -d '{
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }'
```

**Request Body:**

```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." // Required
}
```

**Response - Valid Token (200 OK):**

```json
{
  "valid": true,
  "user": {
    "userId": "12345",
    "email": "john.doe@example.com",
    "username": "johndoe",
    "iat": 1732200000, // Issued at timestamp
    "exp": 1732203600 // Expiration timestamp (1 hour later)
  }
}
```

**Response - Invalid Token (200 OK):**

```json
{
  "valid": false,
  "error": "jwt malformed"
}
```

**Response - Expired Token (200 OK):**

```json
{
  "valid": false,
  "error": "jwt expired"
}
```

## 📁 Project Structure

```
tech-task/
├── apps/
│   ├── web-gateway/              # REST API Gateway Service
│   │   ├── src/
│   │   │   ├── main.ts          # Application entry point
│   │   │   ├── app.module.ts    # Root module with RabbitMQ client
│   │   │   └── auth/
│   │   │       └── auth.controller.ts  # HTTP endpoints
│   │   ├── Dockerfile           # Multi-stage build
│   │   └── package.json
│   │
│   └── jwt-service/              # JWT Microservice
│       ├── src/
│       │   ├── main.ts          # Microservice entry point
│       │   ├── app.module.ts    # Root module
│       │   └── jwt/
│       │       ├── jwt.controller.ts  # RabbitMQ message handlers
│       │       └── jwt.service.ts     # JWT logic (sign/decode)
│       ├── Dockerfile           # Multi-stage build
│       └── package.json
│
├── packages/
│   └── shared/                   # Shared code between services
│       └── src/
│           ├── dtos/            # Data Transfer Objects
│           │   ├── sign-user.dto.ts      # User sign DTO
│           │   └── decode-token.dto.ts   # Token decode DTO
│           ├── config/
│           │   └── rmq.config.ts  # RabbitMQ configuration
│           └── index.ts         # Exports
│
├── docker-compose.yml            # Orchestrates all services
├── turbo.json                    # Turborepo configuration
├── tsconfig.json                 # TypeScript base config
├── package.json                  # Workspace configuration
├── .env.example                  # Environment variables template
└── README.md                     # This file
```

## 🔧 Configuration

### Environment Variables

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

**Available Variables:**

| Variable       | Default                | Description                |
| -------------- | ---------------------- | -------------------------- |
| `RABBITMQ_URL` | `amqp://rabbitmq:5672` | RabbitMQ connection URL    |
| `JWT_SECRET`   | (required)             | Secret key for JWT signing |
| `PORT`         | `3001`                 | Web Gateway port           |
| `NODE_ENV`     | `development`          | Environment mode           |

**⚠️ Important:** Always change `JWT_SECRET` in production!

## 🧪 Testing

### Manual Testing with curl

```bash
# Test 1: Create a JWT token
TOKEN=$(curl -s -X POST http://localhost:3001/auth/sign-user \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","username":"testuser","userId":"123"}' \
  | grep -o '"token":"[^"]*"' | cut -d'"' -f4)

echo "Token created: $TOKEN"

# Test 2: Decode the token
curl -X POST http://localhost:3001/auth/decode-token \
  -H "Content-Type: application/json" \
  -d "{\"token\":\"$TOKEN\"}"
```

### Using Postman

1. Import the API endpoints into Postman
2. Create a new request: `POST http://localhost:3001/auth/sign-user`
3. Set header: `Content-Type: application/json`
4. Set body with user data
5. Send request and copy the token
6. Use token in `POST http://localhost:3001/auth/decode-token`

## 🐳 Docker Commands

```bash
# Start all services
docker-compose up

# Start in background
docker-compose up -d

# Rebuild and start
docker-compose up --build

# View logs
docker-compose logs

# View logs for specific service
docker-compose logs web-gateway
docker-compose logs jwt-service
docker-compose logs rabbitmq

# Follow logs in real-time
docker-compose logs -f

# Stop all services
docker-compose down

# Stop and remove volumes
docker-compose down -v

# View running containers
docker-compose ps

# Restart a specific service
docker-compose restart web-gateway
```

## 🏆 Key Features

- ✅ **Microservices Architecture** - Separation of concerns with independent services
- ✅ **Message Queue Communication** - RabbitMQ for reliable inter-service messaging
- ✅ **RPC Pattern** - Request-Reply pattern for synchronous-like communication
- ✅ **JWT Authentication** - Industry-standard token-based authentication
- ✅ **Token Expiration** - 1-hour expiration for security
- ✅ **DTO Validation** - Automatic request validation with class-validator
- ✅ **Type Safety** - Full TypeScript with strict mode
- ✅ **Docker Containerization** - Consistent environments across development and production
- ✅ **Monorepo Structure** - Shared code between services with Turborepo
- ✅ **Health Checks** - RabbitMQ health monitoring before service startup
- ✅ **Auto-Reconnection** - Resilient RabbitMQ connections with automatic retry
- ✅ **Error Handling** - Comprehensive error handling and validation
- ✅ **Production Ready** - Multi-stage Docker builds for optimized images

## 📚 Technical Highlights

### RabbitMQ RPC Pattern

The services communicate using RabbitMQ's RPC (Remote Procedure Call) pattern:

```typescript
// Web Gateway sends RPC request
const result = await firstValueFrom(
  this.jwtClient.send('jwt.sign', userData)
);

// JWT Service handles RPC request
@MessagePattern('jwt.sign')
signUser(data: SignUserDto) {
  return this.jwtService.signUser(data);
}
```

### JWT Token Structure

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxMjM0NSIsImVtYWlsIjoiam9obi5kb2VAZXhhbXBsZS5jb20iLCJ1c2VybmFtZSI6ImpvaG5kb2UiLCJpYXQiOjE3MzIyMDAwMDAsImV4cCI6MTczMjIwMzYwMH0.signature

├─────────────── HEADER ──────────────┤ ├──────────────────── PAYLOAD ─────────────────────┤ ├─ SIGNATURE ─┤
```

- **Algorithm**: HS256 (HMAC with SHA-256)
- **Expiration**: 1 hour (3600 seconds)
- **Claims**: userId, email, username, iat (issued at), exp (expiration)

### Shared Package Architecture

The `@shared/common` package provides:

- **DTOs** with validation decorators
- **RabbitMQ configuration** (URLs, queue names, patterns)
- **TypeScript types** shared between services

This ensures consistency and reduces code duplication.

## 🚀 What I Learned Building This

- **Microservices Architecture** - Breaking monolithic applications into independent services
- **Message Queues** - Asynchronous communication patterns with RabbitMQ
- **RPC Pattern** - Implementing request-reply messaging for synchronous-like operations
- **Docker Multi-Stage Builds** - Optimizing container images for production
- **Turborepo** - Managing monorepo with multiple applications and shared packages
- **NestJS Microservices** - Building scalable Node.js microservices
- **JWT Authentication Flow** - Token generation, validation, and expiration handling
- **Service Orchestration** - Using Docker Compose to manage multiple services
- **Type-Safe Development** - Leveraging TypeScript across multiple services

## 🔮 Future Improvements

- [ ] Add comprehensive unit and integration tests (Jest)
- [ ] Implement user database (PostgreSQL or MongoDB)
- [ ] Add refresh token mechanism for extended sessions
- [ ] Implement role-based access control (RBAC)
- [ ] Add API documentation with Swagger/OpenAPI
- [ ] Set up CI/CD pipeline (GitHub Actions)
- [ ] Add monitoring and logging (Prometheus, Grafana)
- [ ] Implement rate limiting and request throttling
- [ ] Add API Gateway (Kong or Nginx)
- [ ] Deploy to cloud (AWS, GCP, or Azure)
- [ ] Add Kubernetes deployment manifests
- [ ] Implement distributed tracing (Jaeger)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Your Name**

- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourprofile)
- Email: your.email@example.com

---

## 📞 Support

If you have any questions or need help getting started:

1. Check the [Issues](https://github.com/yourusername/tech-task/issues) page
2. Open a new issue if your question isn't already answered
3. Reach out via email or LinkedIn

---

**⭐ If you found this project helpful, please give it a star!**

_Built with ❤️ using NestJS, RabbitMQ, and Docker_
