# MongoDB Atlas Setup Guide for Doctor Appointment System

## Step 1: Create MongoDB Atlas Account

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register)
2. Sign up for a free account (or sign in if you already have one)
3. Verify your email address

## Step 2: Create a New Cluster

1. After logging in, click **"Build a Database"** or **"Create"**
2. Choose **"M0 FREE"** tier (perfect for development)
3. Select your preferred **Cloud Provider** and **Region** (choose one closest to you)
4. Name your cluster (e.g., "DoctorAppointmentCluster")
5. Click **"Create Cluster"** (this may take 3-5 minutes)

## Step 3: Set Up Database Access (Create Database User)

1. In the left sidebar, click **"Database Access"** under Security
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication method
4. Create a username (e.g., `doctorapp_user`)
5. Create a strong password (save this - you'll need it!)
6. Under **"Database User Privileges"**, select **"Read and write to any database"**
7. Click **"Add User"**

## Step 4: Set Up Network Access

1. In the left sidebar, click **"Network Access"** under Security
2. Click **"Add IP Address"**
3. For development, click **"Allow Access from Anywhere"** (0.0.0.0/0)
   - **Note:** For production, you should restrict this to specific IP addresses
4. Click **"Confirm"**

## Step 5: Get Your Connection String

1. Go back to **"Database"** in the left sidebar
2. Click **"Connect"** button on your cluster
3. Select **"Connect your application"**
4. Choose **"Driver: Node.js"** and select the latest version
5. Copy the connection string - it will look like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

## Step 6: Update Your .env File

1. Open the `.env` file in the root of your project
2. Replace the `MONGO_URL` with your MongoDB Atlas connection string:
   ```env
   PORT=8080
   NODE_MODE=development
   MONGO_URL=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/doctor_appointment?retryWrites=true&w=majority
   JWT_SECRET=your_jwt_secret_key_here_make_it_random_and_long
   ```

3. **Important:** Replace the following in the connection string:
   - `<username>` with your database username
   - `<password>` with your database password
   - Add `/doctor_appointment` after `.mongodb.net` to specify the database name
   - Add a `JWT_SECRET` for authentication

**Example:**
```env
PORT=8080
NODE_MODE=development
MONGO_URL=mongodb+srv://doctorapp_user:MySecurePass123@cluster0.abc123.mongodb.net/doctor_appointment?retryWrites=true&w=majority
JWT_SECRET=9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8
```

## Step 7: Install Dependencies

Open your terminal in the project directory and run:

```bash
npm install
```

## Step 8: Install Client Dependencies

Navigate to the client folder and install dependencies:

```bash
cd client
npm install
cd ..
```

## Step 9: Start the Application

Run both server and client together:

```bash
npm run dev
```

Or run them separately:
- **Server only:** `npm run server`
- **Client only:** `npm run client`

## Step 10: Verify Connection

1. Check your terminal - you should see:
   - `Mongodb connected <your-cluster-url>`
   - `Server Running in development Mode on port 8080`
2. Open your browser and go to `http://localhost:3000`

## Troubleshooting

### Connection Error: "Authentication Failed"
- Double-check your username and password in the .env file
- Make sure there are no special characters that need URL encoding in your password
- If your password has special characters, encode them:
  - `@` becomes `%40`
  - `#` becomes `%23`
  - `$` becomes `%24`
  - `%` becomes `%25`

### Connection Error: "Could not connect to server"
- Verify your IP address is whitelisted in Network Access
- Check your internet connection
- Wait a few minutes if you just created the cluster

### Error: "Cannot find module"
- Run `npm install` in the root directory
- Run `npm install` in the client directory

### Port Already in Use
- Change the PORT in your .env file to something else (e.g., 8081)
- Or kill the process using port 8080

## Additional Tips

1. **Monitor Your Database:** Go to MongoDB Atlas dashboard > Browse Collections to see your data
2. **Free Tier Limits:** M0 cluster has 512MB storage - sufficient for development
3. **Security:** Never commit your .env file to version control (it's already in .gitignore)
4. **Backups:** MongoDB Atlas provides automated backups even on free tier

## Need Help?

- MongoDB Atlas Documentation: https://docs.atlas.mongodb.com/
- Mongoose Documentation: https://mongoosejs.com/docs/

---

**Your project is now ready to use MongoDB Atlas! 🎉**
