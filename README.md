# Secure Web with Docker Secret

A secure web application that integrates with Redis using Docker secrets for password management.

## Architecture

```
Web App → Redis (Password stored in Docker Secret)
         ↓
    Docker Compose / Docker Swarm
```

## Features

- ✅ Simple web form for user input (Kritik & Saran)
- ✅ Redis integration for message storage
- ✅ Docker Secret for Redis password security
- ✅ Docker Compose and Docker Swarm support
- ✅ Message persistence with timestamps
- ✅ Error handling and user feedback

## Quick Start

### 1. Setup Secrets
```bash
# Create secrets directory
mkdir -p secrets

# Set Redis password (replace with your secure password)
echo "your_secure_password_here" > secrets/redis_password.txt
```

### 2. Docker Compose (Development)
```bash
# Start with Docker Compose
docker-compose up --build

# Access the application
open http://localhost:3000
```

### 3. Docker Swarm (Production)
```bash
# Initialize Docker Swarm (if not already done)
docker swarm init

# Create Docker secret
echo "your_secure_password_here" | docker secret create redis_password -

# Deploy stack
docker stack deploy -c docker-stack.yml web-app

# Check services
docker service ls
```

## API Endpoints

### POST /api/submit
Submit a message to Redis

**Request:**
```json
{
  "message": "Your feedback message here"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Pesan berhasil disimpan di Redis"
}
```

## Docker Commands

### Compose Commands
```bash
# Start services
docker-compose up

# Start in background
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f
```

### Swarm Commands
```bash
# Deploy stack
docker stack deploy -c docker-stack.yml web-app

# List services
docker service ls

# Scale service
docker service scale web-app_web=3

# Remove stack
docker stack rm web-app
```

## Security Features

- 🔐 Redis password stored in Docker Secret
- 🔐 Password not exposed in environment variables
- 🔐 Secure file-based secret management
- 🔐 Network isolation with custom bridge network

## Data Persistence

- Redis data persisted in Docker volumes
- Messages stored with timestamps and unique IDs
- Automatic cleanup (keeps last 100 messages)

## Troubleshooting

### Redis Connection Issues
```bash
# Check Redis container
docker-compose logs redis

# Test Redis connection
docker-compose exec redis redis-cli -a your_password ping
```

### Secret Issues
```bash
# Verify secret exists
docker secret ls

# Check secret content (Swarm only)
docker secret inspect redis_password
```

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── api/submit/route.ts    # API endpoint
│   │   └── page.tsx               # Frontend form
│   └── lib/
│       └── redis.ts               # Redis configuration
├── docker-compose.yml             # Compose configuration
├── docker-stack.yml              # Swarm configuration
├── Dockerfile                    # Container definition
└── secrets/
    └── redis_password.txt        # Redis password
```
