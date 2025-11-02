const userModel = require("../models/userModels");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const doctorModel = require("../models/doctorModel");
const appointmentModel = require("../models/appointmentModel");
const moment = require("moment");
//register callback
const registerController = async (req, res) => {
  try {
    const exisitingUser = await userModel.findOne({ email: req.body.email });
    if (exisitingUser) {
      return res
        .status(200)
        .send({ message: "User Already Exist", success: false });
    }
    const password = req.body.password;
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    req.body.password = hashedPassword;
    const newUser = new userModel(req.body);
    await newUser.save();
    res.status(201).send({ message: "Register Sucessfully", success: true });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: `Register Controller ${error.message}`,
    });
  }
};

// login callback
const loginController = async (req, res) => {
  try {
    const user = await userModel.findOne({ email: req.body.email });
    if (!user) {
      return res
        .status(200)
        .send({ message: "user not found", success: false });
    }
    const isMatch = await bcrypt.compare(req.body.password, user.password);
    if (!isMatch) {
      return res
        .status(200)
        .send({ message: "Invlid EMail or Password", success: false });
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });
    res.status(200).send({ message: "Login Success", success: true, token });
  } catch (error) {
    console.log(error);
    res.status(500).send({ message: `Error in Login CTRL ${error.message}` });
  }
};

const authController = async (req, res) => {
  try {
    const user = await userModel.findById({ _id: req.body.userId });
    user.password = undefined;
    if (!user) {
      return res.status(200).send({
        message: "user not found",
        success: false,
      });
    } else {
      res.status(200).send({
        success: true,
        data: user,
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).send({
      message: "auth error",
      success: false,
      error,
    });
  }
};

// APpply DOctor CTRL
const applyDoctorController = async (req, res) => {
  try {
    // Create new doctor with pending status
    const newDoctor = new doctorModel({ ...req.body, status: "pending" });
    await newDoctor.save();
    
    // Find admin user
    const adminUser = await userModel.findOne({ isAdmin: true });
    
    if (!adminUser) {
      return res.status(404).send({
        success: false,
        message: "Admin user not found. Please contact support.",
      });
    }
    
    // Add notification for admin
    const notifcation = adminUser.notifcation;
    notifcation.push({
      type: "apply-doctor-request",
      message: `${newDoctor.firstName} ${newDoctor.lastName} Has Applied For A Doctor Account`,
      data: {
        doctorId: newDoctor._id,
        name: newDoctor.firstName + " " + newDoctor.lastName,
        onClickPath: "/admin/doctors",
      },
    });
    await userModel.findByIdAndUpdate(adminUser._id, { notifcation });
    
    res.status(201).send({
      success: true,
      message: "Doctor Account Applied Successfully! Admin will review your application.",
    });
  } catch (error) {
    console.log("Apply Doctor Error:", error);
    res.status(500).send({
      success: false,
      error: error.message,
      message: "Error while applying for doctor account. Please try again.",
    });
  }
};

//notification ctrl
const getAllNotificationController = async (req, res) => {
  try {
    const user = await userModel.findOne({ _id: req.body.userId });
    const seennotification = user.seennotification;
    const notifcation = user.notifcation;
    seennotification.push(...notifcation);
    user.notifcation = [];
    user.seennotification = notifcation;
    const updatedUser = await user.save();
    res.status(200).send({
      success: true,
      message: "all notification marked as read",
      data: updatedUser,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      message: "Error in notification",
      success: false,
      error,
    });
  }
};

// delete notifications
const deleteAllNotificationController = async (req, res) => {
  try {
    const user = await userModel.findOne({ _id: req.body.userId });
    user.notifcation = [];
    user.seennotification = [];
    const updatedUser = await user.save();
    updatedUser.password = undefined;
    res.status(200).send({
      success: true,
      message: "Notifications Deleted successfully",
      data: updatedUser,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "unable to delete all notifications",
      error,
    });
  }
};

//GET ALL DOC
const getAllDocotrsController = async (req, res) => {
  try {
    const doctors = await doctorModel.find({ status: "approved" });
    res.status(200).send({
      success: true,
      message: "Docots Lists Fetched Successfully",
      data: doctors,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      error,
      message: "Errro WHile Fetching DOcotr",
    });
  }
};

//BOOK APPOINTMENT
const bookeAppointmnetController = async (req, res) => {
  try {
    console.log("📅 Booking Request Received:");
    console.log("  Original Date:", req.body.date);
    console.log("  Original Time:", req.body.time);
    
    // Parse and combine date and time properly
    const appointmentDate = moment(req.body.date, "DD-MM-YYYY");
    const appointmentTime = moment(req.body.time, "HH:mm");
    
    console.log("  Parsed Date:", appointmentDate.format("DD-MM-YYYY"));
    console.log("  Parsed Time:", appointmentTime.format("HH:mm"));
    
    // Combine date and time into a single datetime
    const combinedDateTime = moment(appointmentDate).set({
      hour: appointmentTime.get('hour'),
      minute: appointmentTime.get('minute'),
      second: 0,
      millisecond: 0
    });
    
    // Store date as ISO string and time as HH:mm string
    req.body.date = combinedDateTime.toISOString();
    req.body.time = appointmentTime.format("HH:mm");
    req.body.status = "pending";
    req.body.contactMethod = "pending";
    
    console.log("✅ Saving to DB:");
    console.log("  Date (ISO):", req.body.date);
    console.log("  Time (HH:mm):", req.body.time);
    
    // Stringify doctor and user info if they are objects
    if (typeof req.body.doctorInfo === 'object') {
      req.body.doctorInfo = JSON.stringify(req.body.doctorInfo);
    }
    if (typeof req.body.userInfo === 'object') {
      req.body.userInfo = JSON.stringify(req.body.userInfo);
    }
    
    const newAppointment = new appointmentModel(req.body);
    await newAppointment.save();
    
    // Parse back to get userId
    const doctorInfo = typeof req.body.doctorInfo === 'string' 
      ? JSON.parse(req.body.doctorInfo) 
      : req.body.doctorInfo;
    const userInfo = typeof req.body.userInfo === 'string'
      ? JSON.parse(req.body.userInfo)
      : req.body.userInfo;
    
    const user = await userModel.findOne({ _id: doctorInfo.userId });
    user.notifcation.push({
      type: "New-appointment-request",
      message: `A new Appointment Request from ${userInfo.name} on ${moment(req.body.date).format("DD-MM-YYYY")} at ${moment(req.body.time).format("HH:mm")}`,
      onCLickPath: "/doctor-appointments",
    });
    await user.save();
    res.status(200).send({
      success: true,
      message: "Appointment booked successfully! Doctor will contact you soon.",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      error,
      message: "Error While Booking Appointment",
    });
  }
};

// booking bookingAvailabilityController
const bookingAvailabilityController = async (req, res) => {
  try {
    const date = moment(req.body.date, "DD-MM-YY").toISOString();
    const fromTime = moment(req.body.time, "HH:mm")
      .subtract(1, "hours")
      .toISOString();
    const toTime = moment(req.body.time, "HH:mm").add(1, "hours").toISOString();
    const doctorId = req.body.doctorId;
    const appointments = await appointmentModel.find({
      doctorId,
      date,
      time: {
        $gte: fromTime,
        $lte: toTime,
      },
    });
    if (appointments.length > 0) {
      return res.status(200).send({
        message: "Appointments not Availibale at this time",
        success: true,
      });
    } else {
      return res.status(200).send({
        success: true,
        message: "Appointments available",
      });
    }
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      error,
      message: "Error In Booking",
    });
  }
};

const userAppointmentsController = async (req, res) => {
  try {
    const appointments = await appointmentModel.find({
      userId: req.body.userId,
    });
    res.status(200).send({
      success: true,
      message: "Users Appointments Fetch SUccessfully",
      data: appointments,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      error,
      message: "Error In User Appointments",
    });
  }
};

// GET ALL PATIENTS WHO BOOKED APPOINTMENTS
const getAllPatientsController = async (req, res) => {
  try {
    const appointments = await appointmentModel.find({}).sort({ createdAt: -1 });
    
    // Extract unique patients with their appointment details
    const patientsMap = new Map();
    
    for (const appointment of appointments) {
      try {
        const userInfo = typeof appointment.userInfo === 'string' 
          ? JSON.parse(appointment.userInfo) 
          : appointment.userInfo;
        
        const doctorInfo = typeof appointment.doctorInfo === 'string'
          ? JSON.parse(appointment.doctorInfo)
          : appointment.doctorInfo;
        
        const userId = appointment.userId.toString();
        
        // Each unique userId gets their own entry with their correct name
        if (!patientsMap.has(userId)) {
          // Log appointment date and time for debugging
          console.log(`📅 Processing Appointment for ${userInfo.name}:`);
          console.log(`  Raw date: ${appointment.date}`);
          console.log(`  Raw time: ${appointment.time}`);
          console.log(`  Date type: ${typeof appointment.date}`);
          console.log(`  Time type: ${typeof appointment.time}`);
          
          // Get the most recent appointment date/time
          let appointmentDate = appointment.date;
          let appointmentTime = appointment.time;
          
          // If date is an ISO string, format it for display
          if (appointmentDate && appointmentDate.includes('T')) {
            console.log(`  Date is ISO format: ${appointmentDate}`);
            // Keep ISO for frontend to format
          } else if (appointmentDate) {
            console.log(`  Date is string format: ${appointmentDate}`);
          }
          
          if (!appointmentTime) {
            appointmentTime = '00:00';
            console.log(`  ⚠️ Time is missing, using default: ${appointmentTime}`);
          } else {
            console.log(`  ✅ Time found: ${appointmentTime}`);
          }
          
          patientsMap.set(userId, {
            _id: appointment._id,
            userId: userId,
            name: userInfo.name || 'Unknown Patient', // Use name from userInfo
            email: userInfo.email || 'No email',
            phone: appointment.patientPhone || 'Not provided',
            doctorName: doctorInfo.firstName && doctorInfo.lastName 
              ? `Dr. ${doctorInfo.firstName} ${doctorInfo.lastName}`
              : 'Unknown Doctor',
            appointmentDate: appointmentDate, // Keep original format
            appointmentTime: appointmentTime, // HH:mm string format
            status: appointment.status,
            totalAppointments: 1,
            appointments: [{
              date: appointmentDate,
              time: appointmentTime,
              doctor: `Dr. ${doctorInfo.firstName} ${doctorInfo.lastName}`,
              status: appointment.status
            }]
          });
        } else {
          // Increment appointment count for this specific user
          const patient = patientsMap.get(userId);
          patient.totalAppointments += 1;
          // Keep the most recent appointment details visible
          patient.appointments.push({
            date: appointment.date,
            time: appointment.time,
            doctor: `Dr. ${doctorInfo.firstName} ${doctorInfo.lastName}`,
            status: appointment.status
          });
        }
      } catch (error) {
        console.log("Error parsing appointment:", error);
      }
    }
    
    // Convert map to array
    const patients = Array.from(patientsMap.values());
    
    console.log(`Total unique patients: ${patients.length}`);
    patients.forEach(p => console.log(`Patient: ${p.name} (${p.email}) - ${p.totalAppointments} appointments`));
    
    res.status(200).send({
      success: true,
      message: "All Patients Fetched Successfully",
      data: patients,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      error,
      message: "Error Fetching Patients",
    });
  }
};

module.exports = {
  loginController,
  registerController,
  authController,
  applyDoctorController,
  getAllNotificationController,
  deleteAllNotificationController,
  getAllDocotrsController,
  bookeAppointmnetController,
  bookingAvailabilityController,
  userAppointmentsController,
  getAllPatientsController,
};
