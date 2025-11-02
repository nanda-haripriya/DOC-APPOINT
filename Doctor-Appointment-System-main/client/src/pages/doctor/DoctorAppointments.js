import React, { useState, useEffect } from "react";
import Layout from "./../../components/Layout";
import axios from "axios";
import moment from "moment";
import { message, Table, Modal, Select, Input } from "antd";

const { TextArea } = Input;
const { Option } = Select;

const DoctorAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [contactModalVisible, setContactModalVisible] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [contactMethod, setContactMethod] = useState("");
  const [doctorNotes, setDoctorNotes] = useState("");
  const [contactTime, setContactTime] = useState("");

  const getAppointments = async () => {
    try {
      const res = await axios.get("/api/v1/doctor//doctor-appointments", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      if (res.data.success) {
        setAppointments(res.data.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAppointments();
  }, []);

  const handleStatus = async (record, status) => {
    try {
      const res = await axios.post(
        "/api/v1/doctor/update-status",
        { appointmentsId: record._id, status },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (res.data.success) {
        message.success(res.data.message);
        getAppointments();
      }
    } catch (error) {
      console.log(error);
      message.error("Something Went Wrong");
    }
  };

  const handleContactPatient = (record) => {
    setSelectedAppointment(record);
    setContactModalVisible(true);
    setContactMethod("");
    setDoctorNotes("");
    setContactTime("");
  };

  const submitContactInfo = async () => {
    if (!contactMethod) {
      message.error("Please select a contact method");
      return;
    }

    try {
      const res = await axios.post(
        "/api/v1/doctor/update-status",
        {
          appointmentsId: selectedAppointment._id,
          status: "ready-to-contact",
          contactMethod,
          doctorNotes,
          contactTime,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (res.data.success) {
        message.success("Patient will be notified! You can now contact them.");
        setContactModalVisible(false);
        getAppointments();
      }
    } catch (error) {
      console.log(error);
      message.error("Failed to update contact information");
    }
  };

  const handleCompleteAppointment = async (record) => {
    try {
      const res = await axios.post(
        "/api/v1/doctor/update-status",
        { appointmentsId: record._id, status: "completed" },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (res.data.success) {
        message.success("Appointment marked as completed");
        getAppointments();
      }
    } catch (error) {
      console.log(error);
      message.error("Something Went Wrong");
    }
  };

  const columns = [
    {
      title: "ID",
      dataIndex: "_id",
    },
    {
      title: "Date & Time",
      dataIndex: "date",
      render: (text, record) => {
        const appointmentDate = moment(record.date).format("DD-MM-YYYY");
        // Time is stored as "HH:mm" string
        const appointmentTime = record.time || "00:00";
        
        return (
          <span>
            {appointmentDate} &nbsp;
            {appointmentTime}
          </span>
        );
      },
    },
    {
      title: "Patient",
      dataIndex: "userInfo",
      render: (text, record) => {
        try {
          const userInfo = JSON.parse(record.userInfo);
          return (
            <div>
              <div><strong>{userInfo.name}</strong></div>
              <div style={{ fontSize: "12px", color: "#666" }}>{userInfo.email}</div>
            </div>
          );
        } catch {
          return <span>N/A</span>;
        }
      },
    },
    {
      title: "Phone",
      dataIndex: "patientPhone",
      render: (text) => (
        <span style={{ color: "#1890ff", fontWeight: "500" }}>
          📞 {text || "Not provided"}
        </span>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (text) => (
        <span
          style={{
            color:
              text === "approved"
                ? "green"
                : text === "ready-to-contact"
                ? "blue"
                : text === "completed"
                ? "purple"
                : text === "reject"
                ? "red"
                : "orange",
            fontWeight: "bold",
          }}
        >
          {text.toUpperCase()}
        </span>
      ),
    },
    {
      title: "Contact",
      dataIndex: "contactMethod",
      render: (text) => text || "Not set",
    },
    {
      title: "Actions",
      dataIndex: "actions",
      render: (text, record) => (
        <div className="d-flex flex-column" style={{ gap: "5px" }}>
          {record.status === "pending" && (
            <>
              <button
                className="btn btn-success btn-sm"
                onClick={() => handleStatus(record, "approved")}
              >
                Approve
              </button>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleStatus(record, "reject")}
              >
                Reject
              </button>
            </>
          )}
          {record.status === "approved" && (
            <button
              className="btn btn-primary btn-sm"
              onClick={() => handleContactPatient(record)}
            >
              Ready to Contact
            </button>
          )}
          {record.status === "ready-to-contact" && (
            <button
              className="btn btn-success btn-sm"
              onClick={() => handleCompleteAppointment(record)}
            >
              Mark Complete
            </button>
          )}
          {record.status === "completed" && (
            <span className="badge bg-success">Completed</span>
          )}
        </div>
      ),
    },
  ];
  return (
    <Layout>
      <h1>Appointments List</h1>
      <Table columns={columns} dataSource={appointments} />

      {/* Contact Patient Modal */}
      <Modal
        title="Contact Patient"
        visible={contactModalVisible}
        onOk={submitContactInfo}
        onCancel={() => setContactModalVisible(false)}
        okText="Notify Patient"
      >
        <div style={{ marginBottom: "15px" }}>
          <label style={{ fontWeight: "bold" }}>Patient Information:</label>
          {selectedAppointment && (
            <div style={{ marginTop: "10px", padding: "10px", backgroundColor: "#f5f5f5", borderRadius: "5px" }}>
              {(() => {
                try {
                  const userInfo = JSON.parse(selectedAppointment.userInfo);
                  const appointmentDate = moment(selectedAppointment.date).format("DD-MM-YYYY");
                  // Time is stored as "HH:mm" string
                  const appointmentTime = selectedAppointment.time || "00:00";
                  
                  return (
                    <div>
                      <p><strong>Name:</strong> {userInfo.name}</p>
                      <p><strong>Email:</strong> {userInfo.email}</p>
                      <p style={{ color: "#1890ff", fontSize: "16px" }}>
                        <strong>📞 Phone:</strong> {selectedAppointment.patientPhone || "Not provided"}
                      </p>
                      <p><strong>Appointment:</strong> {appointmentDate} at {appointmentTime}</p>
                    </div>
                  );
                } catch {
                  return <p>Patient info not available</p>;
                }
              })()}
            </div>
          )}
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ fontWeight: "bold", display: "block", marginBottom: "5px" }}>
            Contact Method: <span style={{ color: "red" }}>*</span>
          </label>
          <Select
            style={{ width: "100%" }}
            placeholder="Select how you'll contact the patient"
            value={contactMethod}
            onChange={(value) => setContactMethod(value)}
          >
            <Option value="phone">Phone Call</Option>
            <Option value="video">Video Call</Option>
            <Option value="in-person">In-Person Visit</Option>
            <Option value="message">Message/SMS</Option>
          </Select>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label style={{ fontWeight: "bold", display: "block", marginBottom: "5px" }}>
            Contact Time (Optional):
          </label>
          <Input
            placeholder="e.g., 2:00 PM or Within 1 hour"
            value={contactTime}
            onChange={(e) => setContactTime(e.target.value)}
          />
        </div>

        <div>
          <label style={{ fontWeight: "bold", display: "block", marginBottom: "5px" }}>
            Notes for Patient (Optional):
          </label>
          <TextArea
            rows={3}
            placeholder="Add any special instructions or information for the patient"
            value={doctorNotes}
            onChange={(e) => setDoctorNotes(e.target.value)}
          />
        </div>
      </Modal>
    </Layout>
  );
};

export default DoctorAppointments;