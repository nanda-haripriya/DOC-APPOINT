# MongoDB Connection Setup Guide

## Current Status
Your application is already configured to connect to MongoDB. The connection logic is in `config/db.js`.

## Quick Setup Steps

### Option 1: Local MongoDB (Recommended for Development)

1. **Install MongoDB Community Server**
   - Download from: https://www.mongodb.com/try/download/community
   - Install and start MongoDB service
   - Default connection: `mongodb://localhost:27017`

2. **Create `.env` file** in the root directory with:
   ```
   MONGO_URL=mongodb://localhost:27017/doctor-appointment
   NODE_MODE=development
   PORT=8080
   JWT_SECRET=doctor_appointment_secret_key_2024
   ```

3. **Start the application**
   ```bash
   npm install
   npm run dev
   ```

### Option 2: MongoDB Atlas (Cloud Database)

1. **Create MongoDB Atlas Account**
   - Go to: https://www.mongodb.com/cloud/atlas
   - Create a free cluster

2. **Get Connection String**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string

3. **Create `.env` file** with:
   ```
   MONGO_URL=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/doctor-appointment?retryWrites=true&w=majority
   NODE_MODE=development
   PORT=8080
   JWT_SECRET=doctor_appointment_secret_key_2024
   ```

4. **Whitelist IP Address**
   - In Atlas, go to Network Access
   - Add IP Address: 0.0.0.0/0 (allow from anywhere) or your specific IP

## Verify Connection

When you start the server, you should see:
```
Mongodb connected <host>
Server Running in development Mode on port 8080
```

## Troubleshooting

- **Connection timeout**: Check if MongoDB service is running
- **Authentication failed**: Verify username/password in connection string
- **Network error**: Check firewall settings or Atlas IP whitelist

## Test Accounts (After seeding data)
- Admin: admin@test.com / 123456
- Doctor: doctor@test.com / 123456
- User: user@test.com / 123456

## Seed Database (Optional)
```bash
npm run seed
```
