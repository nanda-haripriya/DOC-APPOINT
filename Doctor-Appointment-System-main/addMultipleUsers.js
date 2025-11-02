const mongoose = require("mongoose");
const colors = require("colors");
const dotenv = require("dotenv");
const userModel = require("./models/userModels");
const bcrypt = require("bcryptjs");

dotenv.config();

const addMultipleUsers = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL, {
      serverSelectionTimeoutMS: 30000,
      socketTimeoutMS: 45000,
      family: 4,
    });
    console.log("✅ MongoDB connected!".bgGreen.white);

    const newUsers = [
      {
        name: "Alice Johnson",
        email: "alice@test.com",
        password: "user123",
      },
      {
        name: "Bob Smith",
        email: "bob@test.com",
        password: "user123",
      },
      {
        name: "Charlie Brown",
        email: "charlie@test.com",
        password: "user123",
      },
      {
        name: "Diana Prince",
        email: "diana@test.com",
        password: "user123",
      },
      {
        name: "Eve Wilson",
        email: "eve@test.com",
        password: "user123",
      },
    ];

    console.log("\n🚀 Adding multiple user accounts...".cyan);

    for (const userData of newUsers) {
      try {
        const existingUser = await userModel.findOne({ email: userData.email });

        if (existingUser) {
          console.log(`⚠️  User ${userData.name} (${userData.email}) already exists`.yellow);
          continue;
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(userData.password, salt);

        const newUser = new userModel({
          name: userData.name,
          email: userData.email,
          password: hashedPassword,
          isAdmin: false,
          isDoctor: false,
        });
        await newUser.save();

        console.log(`✅ Added: ${userData.name} (${userData.email})`.green);
      } catch (error) {
        console.log(`❌ Error adding ${userData.name}: ${error.message}`.red);
      }
    }

    const totalUsers = await userModel.countDocuments({ isAdmin: false, isDoctor: false });
    console.log("\n=== Summary ===".bgBlue.white);
    console.log(`📊 Total Regular Users: ${totalUsers}`.cyan);
    console.log(`✅ User accounts created successfully!`.green);
    console.log(`\n🔐 All users have password: user123`.yellow);

    process.exit(0);
  } catch (error) {
    console.log("❌ Error:".bgRed.white, error);
    process.exit(1);
  }
};

console.log("👥 Adding Multiple User Accounts...".bgCyan.white);
addMultipleUsers();
