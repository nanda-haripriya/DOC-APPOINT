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

// Add 5 more doctors
const addMoreDoctors = async () => {
  try {
    await connectDB();

    console.log("Adding 5 more doctors...".bgYellow.black);

    const doctorsData = [
      {
        user: {
          name: "Dr. Sarah Johnson",
          email: "sarah.johnson@hospital.com",
          password: "doctor123",
        },
        profile: {
          firstName: "Sarah",
          lastName: "Johnson",
          phone: "9876543210",
          email: "sarah.johnson@hospital.com",
          website: "https://drsarahjohnson.com",
          address: "456 Medical Avenue, Healthcare District",
          specialization: "Dermatologist",
          experience: "8 years",
          feesPerCunsaltation: 450,
          timings: ["10:00", "17:00"],
        },
      },
      {
        user: {
          name: "Dr. Michael Chen",
          email: "michael.chen@hospital.com",
          password: "doctor123",
        },
        profile: {
          firstName: "Michael",
          lastName: "Chen",
          phone: "9876543211",
          email: "michael.chen@hospital.com",
          website: "https://drmichaelchen.com",
          address: "789 Health Plaza, Medical Center",
          specialization: "Neurologist",
          experience: "12 years",
          feesPerCunsaltation: 700,
          timings: ["09:30", "18:30"],
        },
      },
      {
        user: {
          name: "Dr. Emily Davis",
          email: "emily.davis@hospital.com",
          password: "doctor123",
        },
        profile: {
          firstName: "Emily",
          lastName: "Davis",
          phone: "9876543212",
          email: "emily.davis@hospital.com",
          website: "https://dremilydavis.com",
          address: "321 Wellness Street, Care City",
          specialization: "Pediatrician",
          experience: "7 years",
          feesPerCunsaltation: 400,
          timings: ["08:00", "16:00"],
        },
      },
      {
        user: {
          name: "Dr. Robert Williams",
          email: "robert.williams@hospital.com",
          password: "doctor123",
        },
        profile: {
          firstName: "Robert",
          lastName: "Williams",
          phone: "9876543213",
          email: "robert.williams@hospital.com",
          website: "https://drrobertwilliams.com",
          address: "555 Hospital Road, Medical District",
          specialization: "Orthopedic Surgeon",
          experience: "15 years",
          feesPerCunsaltation: 800,
          timings: ["10:00", "19:00"],
        },
      },
      {
        user: {
          name: "Dr. Lisa Martinez",
          email: "lisa.martinez@hospital.com",
          password: "doctor123",
        },
        profile: {
          firstName: "Lisa",
          lastName: "Martinez",
          phone: "9876543214",
          email: "lisa.martinez@hospital.com",
          website: "https://drlisamartinez.com",
          address: "888 Care Boulevard, Health City",
          specialization: "Gynecologist",
          experience: "9 years",
          feesPerCunsaltation: 550,
          timings: ["09:00", "17:30"],
        },
      },
    ];

    let addedCount = 0;

    for (const doctorData of doctorsData) {
      // Check if user already exists
      const existingUser = await userModel.findOne({
        email: doctorData.user.email,
      });

      let doctorUser;

      if (existingUser) {
        console.log(
          `Doctor ${doctorData.user.name} already exists!`.bgCyan.white
        );
        doctorUser = existingUser;
      } else {
        // Create Doctor User
        const hashedPassword = await bcrypt.hash(doctorData.user.password, 10);
        doctorUser = await userModel.create({
          name: doctorData.user.name,
          email: doctorData.user.email,
          password: hashedPassword,
          isDoctor: true,
        });
        console.log(`✅ ${doctorData.user.name} user created!`.bgGreen.white);
      }

      // Check if doctor profile exists
      const existingDoctor = await doctorModel.findOne({
        userId: doctorUser._id,
      });

      if (!existingDoctor) {
        // Create Doctor Profile
        await doctorModel.create({
          userId: doctorUser._id,
          ...doctorData.profile,
          status: "approved",
        });
        console.log(
          `✅ ${doctorData.user.name} profile created!`.bgGreen.white
        );
        addedCount++;
      }
    }

    console.log("\n========================================".bgGreen.white);
    console.log(
      `Successfully added ${addedCount} new doctors!`.bgGreen.white.bold
    );
    console.log("========================================".bgGreen.white);

    console.log("\n📋 All Doctors Added:".yellow.bold);
    console.log("1. Dr. Sarah Johnson - Dermatologist (₹450)".cyan);
    console.log("2. Dr. Michael Chen - Neurologist (₹700)".cyan);
    console.log("3. Dr. Emily Davis - Pediatrician (₹400)".cyan);
    console.log("4. Dr. Robert Williams - Orthopedic Surgeon (₹800)".cyan);
    console.log("5. Dr. Lisa Martinez - Gynecologist (₹550)".cyan);

    console.log("\n✅ Refresh your home page to see all doctors!".bgGreen.white);

    process.exit(0);
  } catch (error) {
    console.error(`Error adding doctors: ${error.message}`.bgRed.white);
    process.exit(1);
  }
};

// Run function
addMoreDoctors();
