# 🔧 Reconnect MongoDB Atlas - Quick Fix

## ⚠️ Current Issue
MongoDB Atlas SSL connection errors. Let's fix it!

---

## 🚀 Quick Fix Steps

### Step 1: Stop Current Servers
In your terminal, press **Ctrl + C** to stop the running servers.

### Step 2: Verify .env File
Open `.env` file and make sure it has:

```env
# MongoDB Atlas Connection
MONGO_URL=mongodb+srv://nandahari840:haripriya@cluster0.dql1wnf.mongodb.net/doctor_appointment?retryWrites=true&w=majority

# Port
PORT=8080

# JWT Secret
JWT_SECRET=d62b604d2ff45d8c1f2ba0d38d4a1af3907d2dea9db186a8336c096b023a3d05

# Client URL
CLIENT_URL=http://localhost:3000
```

**Important:** Remove any `&ssl=true` from the MONGO_URL if present.

### Step 3: Restart Everything
```bash
npm run dev
```

### Step 4: Wait for Success
You should see:
```
✅ Mongodb connected ac-syhv7ml-shard-00-XX.dql1wnf.mongodb.net
✅ Server Running in development Mode on port 8080
```

---

## 🔄 Alternative: Check MongoDB Atlas

### Option 1: Whitelist Your IP
1. Go to https://cloud.mongodb.com
2. Login with your account
3. Click on your cluster
4. Click "Network Access" in left menu
5. Click "Add IP Address"
6. Click "Allow Access from Anywhere" (0.0.0.0/0)
7. Click "Confirm"

### Option 2: Get New Connection String
1. Go to MongoDB Atlas Dashboard
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy the connection string
5. Replace password with: `haripriya`
6. Add database name: `doctor_appointment`

**New format:**
```
mongodb+srv://nandahari840:haripriya@cluster0.dql1wnf.mongodb.net/doctor_appointment?retryWrites=true&w=majority
```

---

## 📝 If Still Having Issues

### Check Internet Connection
MongoDB Atlas needs internet. Make sure you're online!

### Check Firewall
Some firewalls block MongoDB. Try:
- Disabling antivirus temporarily
- Adding exception for Node.js
- Using mobile hotspot

### Use Local MongoDB (Alternative)
If Atlas keeps failing, use local MongoDB:

**Install MongoDB Compass** (Free):
1. Download from: https://www.mongodb.com/try/download/compass
2. Install and open
3. Connect to: `mongodb://localhost:27017`

**Update .env:**
```env
MONGO_URL=mongodb://localhost:27017/doctor_appointment
```

**Restart server:**
```bash
npm run dev
```

---

## ✅ Success Indicators

### Terminal should show:
```
[nodemon] starting `node server.js`
✅ Mongodb connected [hostname]
✅ Server Running in development Mode on port 8080
```

### No errors like:
- ❌ MongoNetworkError
- ❌ SSL error
- ❌ Connection timeout

---

## 🎯 Quick Commands

### Stop servers:
```
Ctrl + C
```

### Restart:
```bash
npm run dev
```

### Check MongoDB status:
```bash
npm run dev
# Wait 10 seconds
# Look for green "Mongodb connected" message
```

---

## 📞 Current Configuration

### What I Fixed:
1. ✅ Increased connection timeout to 30 seconds
2. ✅ Added IPv4 preference
3. ✅ Auto-retry on failure

### Your MongoDB Details:
- **Username:** nandahari840
- **Password:** haripriya
- **Cluster:** cluster0.dql1wnf.mongodb.net
- **Database:** doctor_appointment

---

## 🔍 Troubleshooting

### Issue: "MongoNetworkError"
**Solution:** Whitelist IP address in MongoDB Atlas

### Issue: "SSL error"
**Solution:** Remove `&ssl=true` from connection string

### Issue: "Connection timeout"
**Solution:** Check internet connection

### Issue: "Authentication failed"
**Solution:** Verify username/password in .env

---

## 🎉 After Connection Success

### Test the connection:
1. Open browser: http://localhost:3000
2. Login with: user@test.com / user123
3. Check appointments page
4. Should see your appointment data!

---

## 💾 Backup: Create .env File

If `.env` doesn't exist, create it:

**File: `.env`**
```env
# -----------------------------
# Doctor Appointment System ENV
# -----------------------------

# Port where the backend server runs
PORT=8080

# Environment mode (development/production)
NODE_MODE=development

# MongoDB Atlas Connection
MONGO_URL=mongodb+srv://nandahari840:haripriya@cluster0.dql1wnf.mongodb.net/doctor_appointment?retryWrites=true&w=majority

# JWT Secret - Secure random generated token
JWT_SECRET=d62b604d2ff45d8c1f2ba0d38d4a1af3907d2dea9db186a8336c096b023a3d05

# Optional - Client URL
CLIENT_URL=http://localhost:3000
```

Save this file in your project root directory.

---

## 🚀 Ready to Try!

1. **Stop** current servers (Ctrl + C)
2. **Verify** .env file exists
3. **Run** `npm run dev`
4. **Wait** for "Mongodb connected" message
5. **Refresh** browser

**Your MongoDB should connect successfully! 🎉**
