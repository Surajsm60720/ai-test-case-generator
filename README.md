# AI-Based Test Case Generator

An intelligent system that automatically generates comprehensive test cases from Software Requirements Specification (SRS) documents and UI screenshots using AI/LLM technology.

![Status](https://img.shields.io/badge/status-working-success)
![Backend](https://img.shields.io/badge/backend-FastAPI-009688)
![Frontend](https://img.shields.io/badge/frontend-Next.js-black)
![Database](https://img.shields.io/badge/database-PostgreSQL-336791)

## 🌟 Features

- ✅ **Document Upload**: Support for PDF, DOCX, and TXT files
- ✅ **Image Upload**: Upload UI screenshots for visual test case generation
- ✅ **AI-Powered**: Automatic test case generation using OpenRouter LLM
- ✅ **Real-time Processing**: Kafka-based background worker with live job status updates
- ✅ **Modern UI**: Drag-and-drop interface with responsive design
- ✅ **RESTful API**: Well-documented FastAPI endpoints
- ✅ **Object Storage**: MinIO for scalable file storage
- ✅ **Monitoring**: Prometheus & Grafana integration

## 🏗️ Architecture

```
┌─────────────┐      ┌──────────────┐      ┌─────────────┐
│   Next.js   │─────▶│   FastAPI    │─────▶│  PostgreSQL │
│  Frontend   │      │   Backend    │      │  Database   │
│ (Port 3001) │      │ (Port 8000)  │      │ (Port 5432) │
└─────────────┘      └──────────────┘      └─────────────┘
                            │
                            ▼
                     ┌──────────────┐
                     │    Kafka     │
                     │   Message    │
                     │    Queue     │
                     │ (Port 19093) │
                     └──────────────┘
                            │
                            ▼
                     ┌──────────────┐      ┌──────────────┐
                     │  Background  │─────▶│    MinIO     │
                     │   Worker     │      │   Storage    │
                     │  (Docker)    │      │ (Port 9000)  │
                     └──────────────┘      └──────────────┘
```

## 🚀 Complete Setup Guide

Follow these steps to set up the entire system from scratch.

### Prerequisites

Before you begin, ensure you have the following installed:

- **Docker** (version 20.10+) & **Docker Compose** (version 2.0+)
- **Python** 3.10 or higher
- **Node.js** 18+ and **npm**
- **Git** (to clone the repository)

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd ai-test-case-generator
```

### Step 2: Configure Environment Variables

Create a `.env` file in the `backend/` directory:

```bash
cd backend
cat > .env << EOF
# Database Configuration
DATABASE_URL=postgresql://user:password@localhost:5432/testcase_db

# Kafka Configuration
KAFKA_BOOTSTRAP_SERVERS=localhost:19093

# MinIO Configuration
MINIO_URL=http://localhost:9000
MINIO_ACCESS_KEY=minioadmin
MINIO_SECRET_KEY=minioadmin

# OpenRouter API Configuration (Get your key from https://openrouter.ai/)
OPENROUTER_API_KEY=your_openrouter_api_key_here

# LLM Configuration
USE_LLM=true
EOF
```

> **Important**: Replace `your_openrouter_api_key_here` with your actual OpenRouter API key. Get one from [https://openrouter.ai/](https://openrouter.ai/).

### Step 3: Start Docker Infrastructure

From the project root directory:

```bash
cd ..  # Go back to project root
docker compose up -d
```

This command starts all the required services:
- PostgreSQL database
- Kafka + Zookeeper (message broker)
- MinIO (object storage)
- Prometheus (metrics)
- Grafana (monitoring dashboard)
- Kafka UI (Kafka monitoring)
- Kafdrop (alternative Kafka UI)
- Worker (background job processor)

**Wait for all services to be healthy** (approximately 30-60 seconds):

```bash
docker compose ps
```

All containers should show "running" or "healthy" status.

### Step 4: Setup Database Schema

Initialize the database tables:

```bash
cd backend
python3 migrate_db.py
```

You should see output indicating that tables were created successfully.

### Step 5: Install Backend Dependencies

```bash
cd backend  # If not already in backend directory
pip install -r requirements.txt
```

Or install manually:

```bash
pip install fastapi uvicorn sqlalchemy psycopg2-binary boto3 python-multipart python-docx PyPDF2 aiokafka openai
```

### Step 6: Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### Step 7: Start the Backend Server

Open a new terminal and run:

```bash
cd backend
uvicorn main:app --host 0.0.0.0 --port 8000
```

You should see:
```
INFO:     Uvicorn running on http://0.0.0.0:8000 (Press CTRL+C to quit)
```

### Step 8: Start the Frontend Server

Open another terminal and run:

```bash
cd frontend
npm run dev
```

You should see:
```
▲ Next.js 14.x.x
- Local:        http://localhost:3001
```

### Step 9: Verify Everything is Running

Check all services are accessible:

1. **Frontend**: http://localhost:3001
2. **Backend API**: http://localhost:8000/docs
3. **MinIO Console**: http://localhost:9001
4. **Kafka UI**: http://localhost:8080
5. **Kafdrop**: http://localhost:9002
6. **Grafana**: http://localhost:3000
7. **Prometheus**: http://localhost:19090

### Step 10: Test the System

1. Open your browser and navigate to http://localhost:3001
2. Upload a text file or document (e.g., an SRS document)
3. Optionally upload UI screenshots
4. Click "Generate Test Cases"
5. Watch the job status update in real-time
6. View the generated test cases once processing is complete

## 🌐 Service URLs & Credentials

### Application Services

| Service | URL | Credentials | Description |
|---------|-----|-------------|-------------|
| **Frontend** | http://localhost:3001 | - | Next.js web interface |
| **Backend API** | http://localhost:8000 | - | FastAPI REST API |
| **API Docs** | http://localhost:8000/docs | - | Interactive Swagger UI |

### Infrastructure Services

| Service | URL | Username | Password | Description |
|---------|-----|----------|----------|-------------|
| **PostgreSQL** | `localhost:5432` | `user` | `password` | Database |
| **MinIO Console** | http://localhost:9001 | `minioadmin` | `minioadmin` | Object storage UI |
| **MinIO API** | http://localhost:9000 | `minioadmin` | `minioadmin` | S3-compatible API |
| **Kafka** | `localhost:19093` | - | - | Message broker (external) |
| **Kafka UI** | http://localhost:8080 | - | - | Modern Kafka interface |
| **Kafdrop** | http://localhost:9002 | - | - | Lightweight Kafka UI |
| **Zookeeper** | `localhost:2181` | - | - | Kafka coordination |

### Monitoring Services

| Service | URL | Username | Password | Description |
|---------|-----|----------|----------|-------------|
| **Grafana** | http://localhost:3000 | `admin` | `admin` | Metrics dashboard |
| **Prometheus** | http://localhost:19090 | - | - | Metrics collection |

## 📖 Usage Guide

### Using the Web Interface

1. **Access the Application**
   - Open http://localhost:3001 in your browser

2. **Upload Documents**
   - Drag and drop an SRS document (PDF, DOCX, or TXT)
   - Optionally add UI screenshots for visual test case generation

3. **Generate Test Cases**
   - Click the "Generate Test Cases" button
   - Wait for processing to complete (status updates in real-time)

4. **View Results**
   - Click "View Details" on the completed job
   - Review generated test cases
   - Export as JSON if needed

### Using the API

**Health Check:**
```bash
curl http://localhost:8000/health
```

**Upload Document with Images:**
```bash
curl -X POST \
  -F "file=@requirements.pdf" \
  -F "images=@login_screen.png" \
  -F "images=@dashboard.png" \
  http://localhost:8000/api/v1/upload
```

**Response:**
```json
{
  "job_id": 1,
  "status": "PENDING",
  "filename": "requirements.pdf",
  "images_uploaded": 2,
  "created_at": "2025-11-30T12:00:00"
}
```

**Check Job Status:**
```bash
curl http://localhost:8000/api/v1/jobs/1
```

**Get All Jobs:**
```bash
curl http://localhost:8000/api/v1/jobs
```

**Get Test Cases:**
```bash
curl http://localhost:8000/api/v1/jobs/1/testcases
```

## 📁 Project Structure

```
ai-test-case-generator/
├── backend/
│   ├── app/
│   │   ├── __init__.py
│   │   ├── models.py              # SQLAlchemy database models
│   │   ├── database.py            # Database configuration
│   │   ├── kafka_producer.py      # Kafka producer helper
│   │   ├── storage.py             # MinIO integration
│   │   └── routers/
│   │       ├── upload.py          # File upload endpoints
│   │       └── jobs.py            # Job management endpoints
│   ├── worker/
│   │   ├── main.py                # Worker entry point
│   │   ├── processor.py           # Job processing logic
│   │   ├── llm.py                 # LLM integration (OpenRouter)
│   │   └── storage.py             # MinIO helpers for worker
│   ├── .env                       # Environment variables
│   ├── main.py                    # FastAPI application
│   ├── migrate_db.py              # Database migration script
│   ├── requirements.txt           # Python dependencies
│   └── Dockerfile                 # Worker container image
├── frontend/
│   ├── app/
│   │   ├── page.tsx               # Main dashboard page
│   │   ├── jobs/
│   │   │   └── [id]/
│   │   │       └── page.tsx       # Job details page
│   │   ├── layout.tsx             # Root layout
│   │   └── globals.css            # Global styles
│   ├── components/
│   │   ├── FileUpload.tsx         # Drag-and-drop upload
│   │   └── JobTable.tsx           # Job list component
│   ├── package.json               # Node dependencies
│   └── next.config.js             # Next.js configuration
├── infra/
│   ├── prometheus.yml             # Prometheus configuration
│   ├── grafana/
│   │   ├── provisioning/          # Grafana datasources
│   │   └── grafana-dashboard.json # Grafana dashboard
│   └── docker-compose.yml         # Infrastructure stack
├── docker-compose.yml             # Main docker compose file
└── README.md                      # This file
```

## 🔌 API Endpoints Reference

### Jobs API

| Method | Endpoint | Description | Request Body | Response |
|--------|----------|-------------|--------------|----------|
| `GET` | `/health` | Health check | - | `{"status": "healthy"}` |
| `POST` | `/api/v1/upload` | Upload files | Multipart form (file + images) | Job object |
| `GET` | `/api/v1/jobs` | List all jobs | - | Array of jobs |
| `GET` | `/api/v1/jobs/{id}` | Get job details | - | Job object |
| `GET` | `/api/v1/jobs/{id}/testcases` | Get test cases for job | - | Array of test cases |

**Interactive API Documentation:** http://localhost:8000/docs

## 🗄️ Database Schema

### Jobs Table

```sql
CREATE TABLE jobs (
    id SERIAL PRIMARY KEY,
    filename VARCHAR NOT NULL,
    file_path VARCHAR NOT NULL,
    image_paths JSON,                    -- Array of image file paths
    status VARCHAR DEFAULT 'PENDING',    -- PENDING, PROCESSING, COMPLETED, FAILED
    error_message TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

### Test Cases Table

```sql
CREATE TABLE test_cases (
    id SERIAL PRIMARY KEY,
    job_id INTEGER REFERENCES jobs(id) ON DELETE CASCADE,
    test_id VARCHAR NOT NULL,
    description TEXT NOT NULL,
    preconditions TEXT,
    steps JSON NOT NULL,                 -- Array of test steps
    expected_output TEXT NOT NULL,
    priority VARCHAR,                    -- HIGH, MEDIUM, LOW
    category VARCHAR,                    -- FUNCTIONAL, UI, INTEGRATION, etc.
    created_at TIMESTAMP DEFAULT NOW()
);
```

## 🔧 Configuration Details

### Environment Variables

**Backend Configuration (`backend/.env`):**

```bash
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/testcase_db

# Kafka (use localhost for local backend, kafka for Docker)
KAFKA_BOOTSTRAP_SERVERS=localhost:19093

# MinIO Object Storage
MINIO_URL=http://localhost:9000
MINIO_ACCESS_KEY=minioadmin
MINIO_SECRET_KEY=minioadmin

# OpenRouter API (https://openrouter.ai/)
OPENROUTER_API_KEY=sk-or-v1-xxxxxxxxxxxxxxxxxxxx

# LLM Settings
USE_LLM=true
```

### Docker Compose Configuration

The worker container automatically reads from `backend/.env` for configuration.

**Internal vs External Ports:**
- Kafka external (host): `19093`
- Kafka internal (Docker): `29092`
- Prometheus external: `19090`

## 🛡️ Security Considerations

> **Note:** This setup is intended for **development/testing only**. For production:

1. **Change default credentials** for PostgreSQL, MinIO, and Grafana
2. **Use environment-specific .env files** (never commit to Git)
3. **Enable authentication** on all services
4. **Use SSL/TLS** for all connections
5. **Implement rate limiting** on API endpoints
6. **Add user authentication** to the frontend
7. **Secure Kafka** with SASL/SSL
8. **Use secrets management** (e.g., AWS Secrets Manager, HashiCorp Vault)

## 📊 Monitoring & Debugging

### View Worker Logs

```bash
docker logs -f worker
```

### View All Container Logs

```bash
docker compose logs -f
```

### Check Kafka Messages

1. Open Kafka UI: http://localhost:8080
2. Navigate to Topics → `job-processing`
3. View messages in real-time

### Monitor Database

Connect to PostgreSQL:

```bash
docker exec -it postgres psql -U user -d testcase_db
```

Useful queries:

```sql
-- Check all jobs
SELECT * FROM jobs ORDER BY created_at DESC;

-- Check test cases for a specific job
SELECT * FROM test_cases WHERE job_id = 1;

-- Check job statistics
SELECT status, COUNT(*) FROM jobs GROUP BY status;
```

### Monitor MinIO

1. Open MinIO Console: http://localhost:9001
2. Login with `minioadmin` / `minioadmin`
3. Navigate to Buckets → `documents`
4. View uploaded files

### Monitor with Grafana

1. Open Grafana: http://localhost:3000
2. Login with `admin` / `admin`
3. Navigate to Dashboards
4. View pre-configured application dashboard

## 🧪 Testing

### Manual Testing

**Test 1: Simple Text Upload**

```bash
# Create a test file
echo "User should be able to login with valid credentials" > test_requirements.txt

# Upload
curl -X POST \
  -F "file=@test_requirements.txt" \
  http://localhost:8000/api/v1/upload

# Check status (replace {job_id} with the returned ID)
curl http://localhost:8000/api/v1/jobs/{job_id}

# Get test cases
curl http://localhost:8000/api/v1/jobs/{job_id}/testcases | jq
```

**Test 2: Document + Images Upload**

```bash
curl -X POST \
  -F "file=@requirements.pdf" \
  -F "images=@screenshot1.png" \
  -F "images=@screenshot2.png" \
  http://localhost:8000/api/v1/upload
```

### Verify Worker Processing

```bash
# Watch worker logs
docker logs -f worker

# You should see:
# ✅ Worker ready. Waiting for jobs...
# 📨 Received job: X
# ✅ Successfully processed job X
```

## 🐛 Troubleshooting

### Common Issues

**1. Port Conflicts**

If you see "address already in use" errors:

```bash
# Check which process is using the port
sudo lsof -i :8000  # or whichever port

# Kill the process or change the port in configuration
```

**2. Docker Container Won't Start**

```bash
# Check logs
docker compose logs

# Restart specific service
docker compose restart worker

# Rebuild containers
docker compose down
docker compose up -d --build
```

**3. Database Connection Error**

```bash
# Restart PostgreSQL
docker compose restart postgres

# Re-run migrations
cd backend
python3 migrate_db.py
```

**4. Worker Not Processing Jobs**

```bash
# Check worker logs
docker logs -f worker

# Verify Kafka is running
docker compose ps kafka

# Check Kafka topics
# Visit http://localhost:8080 (Kafka UI)

# Restart worker
docker restart worker
```

**5. MinIO Bucket Not Found**

```bash
# Check if bucket exists
docker exec -it minio mc ls myminio

# Recreate bucket
docker compose restart createbuckets

# Or create manually via MinIO Console (http://localhost:9001)
```

**6. LLM Errors (API Key Issues)**

```bash
# Check worker logs for error details
docker logs worker | grep "LLM"

# If "User not found" or "Key limit exceeded":
# 1. Update your OpenRouter API key in backend/.env
# 2. Recreate worker to pick up new env:
docker compose up -d worker --force-recreate
```

**7. Frontend Not Loading**

```bash
# Clear Next.js cache
cd frontend
rm -rf .next
npm run dev

# Check if backend is running
curl http://localhost:8000/health
```

## 🔄 Update & Maintenance

### Update Dependencies

**Backend:**
```bash
cd backend
pip install --upgrade -r requirements.txt
```

**Frontend:**
```bash
cd frontend
npm update
```

### Backup Database

```bash
docker exec postgres pg_dump -U user testcase_db > backup.sql
```

### Restore Database

```bash
docker exec -i postgres psql -U user testcase_db < backup.sql
```

## 🚀 Advanced Usage

### Customize LLM Model

Edit `backend/worker/llm.py` to change the model:

```python
model="openai/gpt-4o",  # or any model from OpenRouter
```

Available models: https://openrouter.ai/models

### Add Custom Test Case Templates

Edit the rule-based generator in `backend/worker/processor.py` to customize fallback test cases.

### Scale Workers

Add more worker instances for parallel processing:

```bash
docker compose up -d --scale worker=3
```

## 📝 License

MIT License - See LICENSE file for details

## 🤝 Contributing

Contributions are welcome! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 🆘 Support

For issues, questions, or suggestions:

- Open an issue on GitHub
- Check existing documentation
- Review closed issues for solutions

## 👥 Authors

Built with ❤️ by the AI Test Case Generator Team

---

**Last Updated:** December 2025  
**Version:** 1.0.0
