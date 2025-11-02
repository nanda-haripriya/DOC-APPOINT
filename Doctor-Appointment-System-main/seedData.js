const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const colors = require("colors");
require("dotenv").config();

const userModel = require("./models/userModels");
const doctorModel = require("./models/doctorModel");

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log(`MongoDB connected ${mongoose.connection.host}`.bgGreen.white);
  } catch (error) {
    console.log(`MongoDB Server Issue ${error}`.bgRed.white);
    process.exit(1);
  }
};

// Seed function
const seedDatabase = async () => {
  try {
    await connectDB();

    console.log("Starting database seeding...".bgYellow.black);

    // Check if admin already exists
    const existingAdmin = await userModel.findOne({ email: "admin@admin.com" });
    let adminUser;

    if (existingAdmin) {
      console.log("Admin user already exists!".bgCyan.white);
      adminUser = existingAdmin;
    } else {
      // Create Admin User
      const adminPassword = await bcrypt.hash("admin123", 10);
      adminUser = await userModel.create({
        name: "Admin User",
        email: "admin@admin.com",
        password: adminPassword,
        isAdmin: true,
      });
      console.log("✅ Admin user created successfully!".bgGreen.white);
      console.log("Email: admin@admin.com | Password: admin123".yellow);
    }

    // Check if test doctor user exists
    const existingDoctorUser = await userModel.findOne({ email: "doctor@test.com" });
    let doctorUser;

    if (existingDoctorUser) {
      console.log("Doctor user already exists!".bgCyan.white);
      doctorUser = existingDoctorUser;
    } else {
      // Create Doctor User
      const doctorPassword = await bcrypt.hash("doctor123", 10);
      doctorUser = await userModel.create({
        name: "Dr. John Smith",
        email: "doctor@test.com",
        password: doctorPassword,
        isDoctor: true,
      });
      console.log("✅ Doctor user created successfully!".bgGreen.white);
      console.log("Email: doctor@test.com | Password: doctor123".yellow);
    }

    // Check if doctor profile exists
    const existingDoctor = await doctorModel.findOne({ userId: doctorUser._id });

    if (existingDoctor) {
      console.log("Doctor profile already exists!".bgCyan.white);
    } else {
      // Create Doctor Profile
      await doctorModel.create({
        userId: doctorUser._id,
        firstName: "John",
        lastName: "Smith",
        phone: "1234567890",
        email: "doctor@test.com",
        website: "https://drjohnsmith.com",
        address: "123 Medical Street, Healthcare City",
        specialization: "Cardiologist",
        experience: "10 years",
        feesPerCunsaltation: 500,
        status: "approved",
        timings: ["09:00", "18:00"],
      });
      console.log("✅ Doctor profile created successfully!".bgGreen.white);
    }

    // Create a regular test user
    const existingUser = await userModel.findOne({ email: "user@test.com" });
    if (!existingUser) {
      const userPassword = await bcrypt.hash("user123", 10);
      await userModel.create({
        name: "Test User",
        email: "user@test.com",
        password: userPassword,
      });
      console.log("✅ Test user created successfully!".bgGreen.white);
      console.log("Email: user@test.com | Password: user123".yellow);
    } else {
      console.log("Test user already exists!".bgCyan.white);
    }

    console.log("\n========================================".bgGreen.white);
    console.log("Database seeding completed successfully!".bgGreen.white.bold);
    console.log("========================================".bgGreen.white);
    console.log("\nYou can now login with:".yellow.bold);
    console.log("1. Admin: admin@admin.com / admin123".cyan);
    console.log("2. Doctor: doctor@test.com / doctor123".cyan);
    console.log("3. User: user@test.com / user123".cyan);

    process.exit(0);
  } catch (error) {
    console.error(`Error seeding database: ${error.message}`.bgRed.white);
    process.exit(1);
  }
};

// Run seed function
seedDatabase();
