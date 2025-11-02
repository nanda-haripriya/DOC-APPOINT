# 🏥 Doctor Appointment System

A full-stack web application built with the MERN stack (MongoDB, Express.js, React.js, Node.js) featuring a beautiful medical-themed UI for managing doctor appointments efficiently.

![MERN Stack](https://img.shields.io/badge/MERN-Stack-green)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-brightgreen)
![React](https://img.shields.io/badge/React-18.x-blue)
![Node.js](https://img.shields.io/badge/Node.js-18.x-green)
![Express](https://img.shields.io/badge/Express-4.x-lightgrey)

---

## ✨ Features

### 👤 For Patients
- ✅ User registration and authentication
- ✅ Browse and search doctors by specialization
- ✅ Book appointments with preferred doctors
- ✅ View appointment history with date/time
- ✅ Manage profile information
- ✅ Real-time notifications
- ✅ Beautiful, responsive UI

### 👨‍⚕️ For Doctors
- ✅ Apply to become a doctor
- ✅ Manage appointment requests (approve/reject)
- ✅ View patient information
- ✅ Update profile and availability
- ✅ View appointment schedule
- ✅ Patient management dashboard

### 👨‍💼 For Admins
- ✅ Approve/reject doctor applications
- ✅ Manage all users
- ✅ Manage all doctors
- ✅ System oversight and control

---

## 🎨 UI Highlights

- 🎨 **Beautiful Medical Theme** - Purple-blue gradient design
- 🏥 **Medical Icons** - Hospital, doctor, and patient emojis
- ✨ **Smooth Animations** - Hover effects and transitions
- 📱 **Responsive Design** - Works on all devices
- 🔔 **Real-time Notifications** - Stay updated
- 📅 **Date/Time Display** - Accurate appointment times

---

## 🛠️ Technologies

### Frontend
- **React.js** - UI library
- **Redux Toolkit** - State management
- **React Router** - Navigation
- **Ant Design** - UI components
- **Axios** - HTTP client
- **Moment.js** - Date handling

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing

---

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account or local MongoDB
- Git

### Clone Repository
```bash
git clone https://github.com/YOUR_USERNAME/doctor-appointment-system.git
cd doctor-appointment-system
```

### Backend Setup
```bash
# Install backend dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your MongoDB connection string
# MONGO_URL=your_mongodb_connection_string
# JWT_SECRET=your_secret_key
# PORT=8080
```

### Frontend Setup
```bash
# Navigate to client folder
cd client

# Install frontend dependencies
npm install

# Return to root
cd ..
```

---

## 🚀 Running the Application

### Development Mode (Both Frontend & Backend)
```bash
npm run dev
```

### Backend Only
```bash
npm run server
```

### Frontend Only
```bash
cd client
npm start
```

### Production Build
```bash
cd client
npm run build
```

---

## 🌐 Environment Variables

Create a `.env` file in the root directory:

```env
# MongoDB Connection
MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/doctor_appointment

# Server Configuration
PORT=8080
NODE_MODE=development

# JWT Secret
JWT_SECRET=your_jwt_secret_key_here

# Client URL
CLIENT_URL=http://localhost:3000
```

---

## 📂 Project Structure

```
doctor-appointment-system/
├── client/                 # Frontend (React)
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── redux/          # State management
│   │   └── styles/         # CSS files
│   └── package.json
├── config/                 # Backend configuration
├── controllers/            # Business logic
├── models/                 # Database schemas
├── routes/                 # API routes
├── middlewares/            # Middleware functions
├── server.js               # Backend entry point
└── package.json            # Backend dependencies
```

---

## 🔑 Test Accounts

### Admin
- **Email**: admin@test.com
- **Password**: 123456

### Doctor
- **Email**: doctor@test.com
- **Password**: 123456

### User/Patient
- **Email**: user@test.com
- **Password**: 123456

---

## 🌟 API Endpoints

### User Routes (`/api/v1/user`)
- `POST /register` - Register new user
- `POST /login` - User login
- `POST /getUserData` - Get user info
- `POST /apply-doctor` - Apply as doctor
- `POST /book-appointment` - Book appointment
- `GET /user-appointments` - Get user appointments
- `GET /all-patients` - Get all patients

### Doctor Routes (`/api/v1/doctor`)
- `POST /getDoctorInfo` - Get doctor details
- `POST /updateProfile` - Update doctor profile
- `GET /doctor-appointments` - Get appointments
- `POST /update-status` - Update appointment status

### Admin Routes (`/api/v1/admin`)
- `GET /getAllUsers` - Get all users
- `GET /getAllDoctors` - Get all doctors
- `POST /changeAccountStatus` - Approve/reject doctor

---

## 📸 Screenshots

### Login Page
Beautiful gradient background with floating medical icons

### Dashboard
Clean interface with sidebar navigation and medical theme

### Appointments
Table view with gradient headers and accurate date/time display

### Doctor Cards
Professional cards with hover effects

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Your Name**
- GitHub: [@YOUR_USERNAME](https://github.com/YOUR_USERNAME)
- Email: your.email@example.com

---

## 🙏 Acknowledgments

- Ant Design for UI components
- MongoDB Atlas for database hosting
- React community for excellent documentation
- All contributors and testers

---

## 📞 Support

For support, email your.email@example.com or open an issue in the repository.

---

## 🔮 Future Enhancements

- [ ] Video consultation feature
- [ ] Payment integration
- [ ] Email notifications
- [ ] SMS reminders
- [ ] Multi-language support
- [ ] Advanced search filters
- [ ] Doctor ratings and reviews
- [ ] Prescription management

---

**⭐ If you like this project, please give it a star!**
