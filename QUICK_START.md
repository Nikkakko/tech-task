# 🚀 Quick Start Guide

## For Recruiters/Reviewers

This project runs with **one command**:

```bash
docker-compose up --build
```

Wait ~30 seconds, then test:

```bash
curl -X POST http://localhost:3001/auth/sign-user \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","username":"testuser","userId":"123"}'
```

You should get a JWT token back! ✅

---

## What This Project Demonstrates

- ✅ Microservices Architecture
- ✅ Message Queue Communication (RabbitMQ)
- ✅ JWT Authentication
- ✅ Docker Containerization
- ✅ TypeScript & Modern JavaScript
- ✅ REST API Design
- ✅ Monorepo Management

---

## Services Running

| Service | URL |
|---------|-----|
| API | http://localhost:3001 |
| RabbitMQ UI | http://localhost:15672 (guest/guest) |

---

## Documentation

- **Full README**: [README.md](./README.md)
- **API Docs**: See README.md
- **Checklist**: [DEPLOYMENT_CHECKLIST.md](./DEPLOYMENT_CHECKLIST.md)

---

Built with ❤️ using NestJS, RabbitMQ, and Docker
