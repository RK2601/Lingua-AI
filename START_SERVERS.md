# How to Start the Servers

## Quick Start

### Option 1: Use the Startup Script (Recommended)
```powershell
.\start-dev.ps1
```

This will open two PowerShell windows:
- One for the backend (port 3000)
- One for the frontend (port 8080)

### Option 2: Manual Start

**Terminal 1 - Backend:**
```powershell
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```powershell
npm run dev
```

## Verify Servers Are Running

After starting, wait 10-15 seconds, then check:

- **Backend**: http://localhost:3000/health
- **Frontend**: http://localhost:8080

## Troubleshooting

### Backend Not Starting

1. **Check if DATABASE_URL is set:**
   ```powershell
   cd backend
   # Check if .env file exists and has DATABASE_URL
   ```

2. **Check for port conflicts:**
   - Backend uses port 3000
   - If something else is using it, change `PORT` in `backend/.env`

3. **Check backend terminal for errors:**
   - Look for database connection errors
   - Look for missing dependencies

### Frontend Not Starting

1. **Check for port conflicts:**
   - Frontend uses port 8080
   - If something else is using it, change port in `vite.config.ts`

2. **Check frontend terminal for errors:**
   - Look for missing dependencies
   - Run `npm install` if needed

### Both Servers Not Starting

1. **Kill existing Node processes:**
   ```powershell
   Get-Process -Name node | Stop-Process -Force
   ```

2. **Reinstall dependencies:**
   ```powershell
   # In root directory
   npm install
   
   # In backend directory
   cd backend
   npm install
   ```

3. **Check Node.js version:**
   - Make sure you have Node.js 18+ installed
   - Run `node --version`

## Access Points

Once servers are running:

- **Frontend**: http://localhost:8080
- **Backend API**: http://localhost:3000/api/v1
- **Health Check**: http://localhost:3000/health

## Login Credentials

- **Email**: admin@linguaai.com
- **Password**: Admin123!

## Admin Pages

- Content Management: http://localhost:8080/admin/content
- Question Bank: http://localhost:8080/admin/questions
- Mock Exam Builder: http://localhost:8080/admin/mock-exams/builder
- Course Wizard: http://localhost:8080/admin/courses/wizard
