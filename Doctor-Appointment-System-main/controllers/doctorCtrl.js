const appointmentModel = require("../models/appointmentModel");
const doctorModel = require("../models/doctorModel");
const userModel = require("../models/userModels");
const getDoctorInfoController = async (req, res) => {
  try {
    const doctor = await doctorModel.findOne({ userId: req.body.userId });
    res.status(200).send({
      success: true,
      message: "doctor data fetch success",
      data: doctor,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      error,
      message: "Error in Fetching Doctor Details",
    });
  }
};

// update doc profile
const updateProfileController = async (req, res) => {
  try {
    const doctor = await doctorModel.findOneAndUpdate(
      { userId: req.body.userId },
      req.body
    );
    res.status(201).send({
      success: true,
      message: "Doctor Profile Updated",
      data: doctor,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Doctor Profile Update issue",
      error,
    });
  }
};

//get single docotor
const getDoctorByIdController = async (req, res) => {
  try {
    const doctor = await doctorModel.findOne({ _id: req.body.doctorId });
    res.status(200).send({
      success: true,
      message: "Sigle Doc Info Fetched",
      data: doctor,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      error,
      message: "Erro in Single docot info",
    });
  }
};

const doctorAppointmentsController = async (req, res) => {
  try {
    const doctor = await doctorModel.findOne({ userId: req.body.userId });
    const appointments = await appointmentModel.find({
      doctorId: doctor._id,
    });
    res.status(200).send({
      success: true,
      message: "Doctor Appointments fetch Successfully",
      data: appointments,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      error,
      message: "Error in Doc Appointments",
    });
  }
};

const updateStatusController = async (req, res) => {
  try {
    const { appointmentsId, status, contactMethod, doctorNotes, contactTime } = req.body;
    
    const updateData = { status };
    if (contactMethod) updateData.contactMethod = contactMethod;
    if (doctorNotes) updateData.doctorNotes = doctorNotes;
    if (contactTime) updateData.contactTime = contactTime;
    
    const appointments = await appointmentModel.findByIdAndUpdate(
      appointmentsId,
      updateData
    );
    
    const user = await userModel.findOne({ _id: appointments.userId });
    const notifcation = user.notifcation;
    
    let notificationMessage = "";
    
    if (status === "approved") {
      notificationMessage = `Your appointment has been approved! Doctor will contact you ${contactMethod ? 'via ' + contactMethod : 'soon'}${contactTime ? ' at ' + contactTime : ''}`;
    } else if (status === "ready-to-contact") {
      notificationMessage = `Doctor is ready to contact you ${contactMethod ? 'via ' + contactMethod : ''}${contactTime ? ' at ' + contactTime : ''}. Please be available.`;
    } else if (status === "completed") {
      notificationMessage = `Your appointment has been completed. Thank you for visiting!`;
    } else {
      notificationMessage = `Your appointment status has been updated to ${status}`;
    }
    
    notifcation.push({
      type: "status-updated",
      message: notificationMessage,
      onCLickPath: "/appointments",
    });
    await user.save();
    
    res.status(200).send({
      success: true,
      message: "Appointment Status Updated",
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      error,
      message: "Error In Update Status",
    });
  }
};

module.exports = {
  getDoctorInfoController,
  updateProfileController,
  getDoctorByIdController,
  doctorAppointmentsController,
  updateStatusController,
};