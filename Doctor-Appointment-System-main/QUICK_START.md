# Quick Start Guide - Doctor Appointment System

## Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (free tier works perfectly)

## Quick Setup (5 Minutes)

### 1. **Install Dependencies**
```bash
npm install
cd client
npm install
cd ..
```

### 2. **Set Up MongoDB Atlas**
Follow the detailed guide in `MONGODB_ATLAS_SETUP.md` or quick steps:

1. Create account at https://www.mongodb.com/cloud/atlas/register
2. Create a FREE cluster (M0)
3. Create database user with username and password
4. Whitelist your IP (or allow 0.0.0.0/0 for development)
5. Get connection string from "Connect" > "Connect your application"

### 3. **Configure Environment Variables**

Copy `.env-sample` to `.env`:
```bash
# Windows PowerShell
Copy-Item .env-sample .env

# Windows Command Prompt
copy .env-sample .env
```

Then edit `.env` and update:
```env
PORT=8080
NODE_MODE=development
MONGO_URL=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/doctor_appointment?retryWrites=true&w=majority
JWT_SECRET=generate_random_32_character_string_here
```

**To generate JWT_SECRET, run:**
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 4. **Start the Application**

Run both frontend and backend together:
```bash
npm run dev
```

Or run separately:
```bash
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm run client
```

### 5. **Access the Application**
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8080

## Project Structure
```
Doctor-Appointment-System-main/
├── client/               # React frontend
├── config/              # Database configuration
├── controllers/         # Route controllers
├── middlewares/         # Custom middlewares
├── models/              # Mongoose models
├── routes/              # API routes
├── server.js            # Express server
├── package.json         # Backend dependencies
└── .env                 # Environment variables (create this)
```

## API Endpoints

### User Routes (`/api/v1/user`)
- User registration, login, profile management
- Appointment booking and management

### Admin Routes (`/api/v1/admin`)
- Admin dashboard and user management
- Doctor approval and management

### Doctor Routes (`/api/v1/doctor`)
- Doctor profile management
- Appointment management
- Schedule management

## Common Issues & Solutions

### Issue: "Cannot find module"
```bash
# Solution: Install dependencies
npm install
cd client && npm install && cd ..
```

### Issue: "MongoDB connection failed"
```bash
# Solution: Check your .env file
# 1. Verify MONGO_URL is correct
# 2. Check username and password
# 3. Ensure IP is whitelisted in MongoDB Atlas
# 4. Encode special characters in password
```

### Issue: "Port 8080 already in use"
```bash
# Solution: Change port in .env
PORT=8081
```

### Issue: "JWT must be provided"
```bash
# Solution: Add JWT_SECRET to .env
JWT_SECRET=your_generated_secret_here
```

## Development Tips

1. **Hot Reload:** The app uses nodemon for backend and React's hot reload for frontend
2. **Database UI:** Use MongoDB Compass or Atlas UI to view your database
3. **API Testing:** Use Postman or Thunder Client to test APIs
4. **Logs:** Check terminal for server logs and browser console for frontend logs

## Next Steps

1. ✅ Set up MongoDB Atlas (see MONGODB_ATLAS_SETUP.md)
2. ✅ Install dependencies
3. ✅ Configure .env file
4. ✅ Start the application
5. 📱 Register as a user/doctor/admin
6. 🏥 Start booking appointments!

## Tech Stack
- **Frontend:** React.js, Ant Design, Redux
- **Backend:** Node.js, Express.js
- **Database:** MongoDB Atlas
- **Authentication:** JWT (JSON Web Tokens)
- **Styling:** Bootstrap, Ant Design

## Support
For detailed MongoDB Atlas setup, see `MONGODB_ATLAS_SETUP.md`

---
**Happy Coding! 🚀**
