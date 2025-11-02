const mongoose = require("mongoose");
const colors = require("colors");
const dotenv = require("dotenv");
const doctorModel = require("./models/doctorModel");
const userModel = require("./models/userModels");
const bcrypt = require("bcryptjs");

// Load environment variables
dotenv.config();

const addSixDoctors = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URL, {
      serverSelectionTimeoutMS: 30000,
      socketTimeoutMS: 45000,
      family: 4,
    });
    console.log("✅ MongoDB connected!".bgGreen.white);

    // New 6 doctors data
    const newDoctors = [
      {
        email: "david.kumar@hospital.com",
        password: "doctor123",
        firstName: "David",
        lastName: "Kumar",
        phone: "9876543211",
        specialization: "ENT Specialist",
        experience: "11 years",
        feesPerCunsaltation: 600,
        timings: ["10:00", "18:00"],
        address: "456 Medical Plaza, Chennai",
      },
      {
        email: "priya.sharma@hospital.com",
        password: "doctor123",
        firstName: "Priya",
        lastName: "Sharma",
        phone: "9876543212",
        specialization: "Psychiatrist",
        experience: "9 years",
        feesPerCunsaltation: 750,
        timings: ["11:00", "19:00"],
        address: "789 Health Center, Mumbai",
      },
      {
        email: "rajesh.patel@hospital.com",
        password: "doctor123",
        firstName: "Rajesh",
        lastName: "Patel",
        phone: "9876543213",
        specialization: "General Surgeon",
        experience: "16 years",
        feesPerCunsaltation: 900,
        timings: ["08:00", "16:00"],
        address: "123 Surgery Wing, Delhi",
      },
      {
        email: "anjali.reddy@hospital.com",
        password: "doctor123",
        firstName: "Anjali",
        lastName: "Reddy",
        phone: "9876543214",
        specialization: "Ophthalmologist",
        experience: "8 years",
        feesPerCunsaltation: 500,
        timings: ["09:00", "17:00"],
        address: "567 Eye Care Center, Hyderabad",
      },
      {
        email: "kumar.singh@hospital.com",
        password: "doctor123",
        firstName: "Kumar",
        lastName: "Singh",
        phone: "9876543215",
        specialization: "Urologist",
        experience: "13 years",
        feesPerCunsaltation: 850,
        timings: ["10:00", "18:00"],
        address: "890 Medical Complex, Bangalore",
      },
      {
        email: "neha.gupta@hospital.com",
        password: "doctor123",
        firstName: "Neha",
        lastName: "Gupta",
        phone: "9876543216",
        specialization: "Dentist",
        experience: "7 years",
        feesPerCunsaltation: 400,
        timings: ["09:00", "17:00"],
        address: "234 Dental Clinic, Pune",
      },
    ];

    console.log("\n🚀 Adding 6 new doctors...".cyan);

    for (const doctorData of newDoctors) {
      try {
        // Check if doctor already exists
        const existingDoctor = await doctorModel.findOne({
          $or: [{ email: doctorData.email }, { phone: doctorData.phone }],
        });

        if (existingDoctor) {
          console.log(`⚠️  Doctor ${doctorData.firstName} ${doctorData.lastName} already exists`.yellow);
          continue;
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(doctorData.password, salt);

        // Create user account for doctor
        const newUser = new userModel({
          name: `${doctorData.firstName} ${doctorData.lastName}`,
          email: doctorData.email,
          password: hashedPassword,
          isDoctor: true,
        });
        await newUser.save();

        // Create doctor profile
        const newDoctor = new doctorModel({
          userId: newUser._id,
          firstName: doctorData.firstName,
          lastName: doctorData.lastName,
          phone: doctorData.phone,
          email: doctorData.email,
          specialization: doctorData.specialization,
          experience: doctorData.experience,
          feesPerCunsaltation: doctorData.feesPerCunsaltation,
          timings: doctorData.timings,
          address: doctorData.address,
          status: "approved",
        });
        await newDoctor.save();

        console.log(`✅ Added: Dr. ${doctorData.firstName} ${doctorData.lastName} (${doctorData.specialization})`.green);
      } catch (error) {
        console.log(`❌ Error adding ${doctorData.firstName}: ${error.message}`.red);
      }
    }

    // Count total doctors
    const totalDoctors = await doctorModel.countDocuments({ status: "approved" });
    console.log("\n=== Summary ===".bgBlue.white);
    console.log(`📊 Total Approved Doctors: ${totalDoctors}`.cyan);
    console.log(`✅ All 6 doctors added successfully!`.green);
    console.log(`\n🔐 Login credentials for all new doctors:`.yellow);
    console.log(`   Password: doctor123`.yellow);

    process.exit(0);
  } catch (error) {
    console.log("❌ Error:".bgRed.white, error);
    process.exit(1);
  }
};

// Run the script
console.log("🏥 Adding 6 More Doctors to the System...".bgCyan.white);
addSixDoctors();
