const mongoose = require("mongoose");
const colors = require("colors");
const dotenv = require("dotenv");
const doctorModel = require("./models/doctorModel");
const userModel = require("./models/userModels");
const bcrypt = require("bcryptjs");

dotenv.config();

const addFourDoctors = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL, {
      serverSelectionTimeoutMS: 30000,
      socketTimeoutMS: 45000,
      family: 4,
    });
    console.log("✅ MongoDB connected!".bgGreen.white);

    const newDoctors = [
      {
        email: "amit.verma@hospital.com",
        password: "doctor123",
        firstName: "Amit",
        lastName: "Verma",
        phone: "9876543217",
        specialization: "Radiologist",
        experience: "10 years",
        feesPerCunsaltation: 650,
        timings: ["09:00", "17:00"],
        address: "101 Imaging Center, Kolkata",
      },
      {
        email: "sneha.iyer@hospital.com",
        password: "doctor123",
        firstName: "Sneha",
        lastName: "Iyer",
        phone: "9876543218",
        specialization: "Endocrinologist",
        experience: "12 years",
        feesPerCunsaltation: 700,
        timings: ["10:00", "18:00"],
        address: "202 Diabetes Clinic, Ahmedabad",
      },
      {
        email: "vikram.rao@hospital.com",
        password: "doctor123",
        firstName: "Vikram",
        lastName: "Rao",
        phone: "9876543219",
        specialization: "Pulmonologist",
        experience: "14 years",
        feesPerCunsaltation: 800,
        timings: ["08:00", "16:00"],
        address: "303 Lung Care Center, Jaipur",
      },
      {
        email: "meera.nair@hospital.com",
        password: "doctor123",
        firstName: "Meera",
        lastName: "Nair",
        phone: "9876543220",
        specialization: "Rheumatologist",
        experience: "9 years",
        feesPerCunsaltation: 600,
        timings: ["11:00", "19:00"],
        address: "404 Arthritis Center, Kochi",
      },
    ];

    console.log("\n🚀 Adding 4 more doctors...".cyan);

    for (const doctorData of newDoctors) {
      try {
        const existingDoctor = await doctorModel.findOne({
          $or: [{ email: doctorData.email }, { phone: doctorData.phone }],
        });

        if (existingDoctor) {
          console.log(`⚠️  Doctor ${doctorData.firstName} ${doctorData.lastName} already exists`.yellow);
          continue;
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(doctorData.password, salt);

        const newUser = new userModel({
          name: `${doctorData.firstName} ${doctorData.lastName}`,
          email: doctorData.email,
          password: hashedPassword,
          isDoctor: true,
        });
        await newUser.save();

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

    const totalDoctors = await doctorModel.countDocuments({ status: "approved" });
    console.log("\n=== Summary ===".bgBlue.white);
    console.log(`📊 Total Approved Doctors: ${totalDoctors}`.cyan);
    console.log(`✅ Done!`.green);

    process.exit(0);
  } catch (error) {
    console.log("❌ Error:".bgRed.white, error);
    process.exit(1);
  }
};

console.log("🏥 Adding 4 More Doctors...".bgCyan.white);
addFourDoctors();
