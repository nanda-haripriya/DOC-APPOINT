const mongoose = require("mongoose");
const colors = require("colors");
const dotenv = require("dotenv");
const appointmentModel = require("./models/appointmentModel");
const doctorModel = require("./models/doctorModel");
const userModel = require("./models/userModels");

// Load environment variables
dotenv.config();

const fixAppointments = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGO_URL, {
      serverSelectionTimeoutMS: 30000,
      socketTimeoutMS: 45000,
      family: 4,
    });
    console.log("✅ MongoDB connected!".bgGreen.white);

    // Get all appointments
    const appointments = await appointmentModel.find({});
    console.log(`\nFound ${appointments.length} appointments`.yellow);

    let fixed = 0;
    let deleted = 0;

    for (const appointment of appointments) {
      try {
        // Try to parse doctorInfo
        let doctorInfo = appointment.doctorInfo;
        if (typeof doctorInfo === "string") {
          try {
            doctorInfo = JSON.parse(doctorInfo);
          } catch {
            console.log(`❌ Invalid doctorInfo for appointment ${appointment._id}`.red);
            doctorInfo = null;
          }
        }

        // If doctorInfo is invalid or empty, try to fix it
        if (!doctorInfo || !doctorInfo.firstName) {
          console.log(`🔧 Fixing appointment ${appointment._id}...`.yellow);

          // Try to find a doctor from the doctorId
          if (appointment.doctorId) {
            const doctor = await doctorModel.findById(appointment.doctorId);
            if (doctor) {
              // Update with valid doctor info
              appointment.doctorInfo = JSON.stringify({
                firstName: doctor.firstName,
                lastName: doctor.lastName,
                specialization: doctor.specialization,
                phone: doctor.phone,
                userId: doctor.userId,
              });

              // Also fix userInfo if needed
              if (appointment.userId) {
                const user = await userModel.findById(appointment.userId);
                if (user) {
                  appointment.userInfo = JSON.stringify({
                    name: user.name,
                    email: user.email,
                  });
                }
              }

              await appointment.save();
              console.log(`✅ Fixed appointment ${appointment._id}`.green);
              fixed++;
            } else {
              // No doctor found, delete this appointment
              await appointmentModel.findByIdAndDelete(appointment._id);
              console.log(`🗑️  Deleted appointment ${appointment._id} (no doctor found)`.red);
              deleted++;
            }
          } else {
            // No doctorId, delete this appointment
            await appointmentModel.findByIdAndDelete(appointment._id);
            console.log(`🗑️  Deleted appointment ${appointment._id} (no doctorId)`.red);
            deleted++;
          }
        } else {
          console.log(`✓ Appointment ${appointment._id} is valid`.green);
        }
      } catch (error) {
        console.log(`❌ Error processing appointment ${appointment._id}: ${error.message}`.red);
      }
    }

    console.log("\n=== Summary ===".bgBlue.white);
    console.log(`✅ Fixed: ${fixed}`.green);
    console.log(`🗑️  Deleted: ${deleted}`.red);
    console.log(`📊 Total processed: ${appointments.length}`.yellow);

    process.exit(0);
  } catch (error) {
    console.log("❌ Error:".bgRed.white, error);
    process.exit(1);
  }
};

// Run the script
console.log("🚀 Starting appointment fix script...".bgCyan.white);
fixAppointments();
