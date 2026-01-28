# Development Setup Guide

## Quick Start

### 1. Environment Setup

#### Backend (.env file in `backend/` directory)
Create `backend/.env` with:
```env
DATABASE_URL=your-supabase-connection-string
JWT_SECRET=dev-secret-key-change-in-production
OPENAI_API_KEY=your-openai-api-key
FRONTEND_URL=http://localhost:8080
ALLOWED_ORIGINS=http://localhost:8080,http://localhost:5173
PORT=3000
```

#### Frontend (.env file in root directory)
Create `.env` in the root directory with:
```env
VITE_API_BASE_URL=http://localhost:3000
```

### 2. Database Setup

```bash
cd backend
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed  # Optional: seed initial data
```

### 3. Start Development Servers

#### Terminal 1 - Backend
```bash
cd backend
npm run dev
```
Backend will run on: **http://localhost:3000**

#### Terminal 2 - Frontend
```bash
npm run dev
```
Frontend will run on: **http://localhost:8080**

### 4. Access the Application

- **Frontend**: http://localhost:8080
- **Backend API**: http://localhost:3000/api/v1
- **Health Check**: http://localhost:3000/health

## Features Available

### For Users
- User registration and authentication
- Dashboard with progress tracking
- Practice tests and mock exams
- AI-powered feedback on writing and speaking
- Community features
- Vocabulary builder

### For Admins (requires admin account)
- `/admin/content` - Bulk import and AI question generation
- `/admin/questions` - Question bank management
- `/admin/mock-exams/builder` - Create mock exams
- `/admin/courses/wizard` - Course creation wizard

## Troubleshooting

### Backend won't start
1. Check if DATABASE_URL is set correctly
2. Ensure Prisma client is generated: `npm run prisma:generate`
3. Check for port conflicts (default: 3000)

### Frontend won't start
1. Check if VITE_API_BASE_URL is set in `.env`
2. Ensure backend is running first
3. Check for port conflicts (default: 8080)

### CORS errors
- Ensure `ALLOWED_ORIGINS` in backend `.env` includes frontend URL
- Check that `VITE_API_BASE_URL` in frontend `.env` points to backend

### Database connection issues
- Verify DATABASE_URL format (Supabase connection string)
- Check if database is accessible
- Ensure SSL mode is set correctly for Supabase

## Next Steps

1. Create an admin user in the database
2. Test content creation features
3. Generate sample questions
4. Build a mock exam
5. Test AI evaluation features
