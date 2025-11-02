const mongoose = require("mongoose");
const colors = require("colors");

const connectDB = async () => {
  try {
    // MongoDB Atlas connection with additional SSL/TLS options
    await mongoose.connect(process.env.MONGO_URL, {
      serverSelectionTimeoutMS: 30000,
      socketTimeoutMS: 45000,
      family: 4, // Use IPv4, skip trying IPv6
    });
    console.log(`Mongodb connected ${mongoose.connection.host}`.bgGreen.white);
  } catch (error) {
    console.log(`Mongodb Server Issue ${error}`.bgRed.white);
    // Retry connection after 5 seconds
    console.log("Retrying connection in 5 seconds...".bgYellow.white);
    setTimeout(connectDB, 5000);
  }
};

module.exports = connectDB;