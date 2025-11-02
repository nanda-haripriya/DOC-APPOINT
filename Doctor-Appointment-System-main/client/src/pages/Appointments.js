import React, { useState, useEffect } from "react";
import axios from "axios";
import Layout from "./../components/Layout";
import moment from "moment";
import { Table, Tag, Alert } from "antd";

const Appointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [currentTime, setCurrentTime] = useState(moment().format('DD-MM-YYYY hh:mm A'));

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(moment().format('DD-MM-YYYY hh:mm A'));
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const getAppointments = async () => {
    try {
      const res = await axios.get("/api/v1/user/user-appointments", {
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

  const columns = [
    {
      title: "ID",
      dataIndex: "_id",
      width: "12%",
    },
    {
      title: "Doctor Info",
      dataIndex: "doctorInfo",
      render: (text, record) => {
        try {
          let doctorInfo = record.doctorInfo;
          if (typeof doctorInfo === "string") {
            doctorInfo = JSON.parse(doctorInfo);
          }

          return (
            <div>
              <div>
                <strong>
                  Dr. {doctorInfo.firstName} {doctorInfo.lastName}
                </strong>
              </div>
              <div style={{ fontSize: "12px", color: "#666" }}>
                {doctorInfo.specialization}
              </div>
              {doctorInfo.phone && (
                <div style={{ fontSize: "12px", color: "#1890ff" }}>
                  📞 {doctorInfo.phone}
                </div>
              )}
            </div>
          );
        } catch (error) {
          console.log("Doctor info parse error:", error);
          return record.doctorInfo ? (
            <span>Doctor Info Available</span>
          ) : (
            <span>N/A</span>
          );
        }
      },
    },
    {
      title: "Appointment Date & Time",
      dataIndex: "date",
      render: (text, record) => {
        console.log("📅 Appointment Record:", {
          date: record.date,
          time: record.time,
          dateType: typeof record.date,
          timeType: typeof record.time
        });

        // Parse the date from the database
        let appointmentMoment;
        if (record.date) {
          if (record.date.includes && record.date.includes("T")) {
            // ISO format
            appointmentMoment = moment(record.date);
          } else {
            // Try parsing as DD-MM-YYYY or other formats
            appointmentMoment = moment(record.date, ["DD-MM-YYYY", "YYYY-MM-DD"]);
          }
        }
        
        // Format the date
        const formattedDate = appointmentMoment && appointmentMoment.isValid() 
          ? appointmentMoment.format("DD-MM-YYYY")
          : "Invalid Date";

        // Get the time from the record
        const appointmentTime = record.time;
        
        // Format the time properly
        let formattedTime = "Not Set";
        
        if (appointmentTime) {
          try {
            // If it's an ISO string with T
            if (typeof appointmentTime === 'string' && appointmentTime.includes("T")) {
              formattedTime = moment(appointmentTime).format("hh:mm A");
            } 
            // If it's in HH:mm format (e.g., "14:30")
            else if (typeof appointmentTime === 'string' && appointmentTime.includes(":")) {
              const timeMoment = moment(appointmentTime, "HH:mm");
              if (timeMoment.isValid()) {
                formattedTime = timeMoment.format("hh:mm A");
              }
            }
            // If time is stored as part of the date ISO string
            else if (record.date && record.date.includes && record.date.includes("T")) {
              formattedTime = moment(record.date).format("hh:mm A");
            }
          } catch (err) {
            console.error("Error formatting time:", err);
            formattedTime = "Error";
          }
        }

        console.log("✅ Formatted:", { formattedDate, formattedTime });

        return (
          <div style={{ lineHeight: 1.5 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ color: '#52c41a' }}>📅</span>
              <span style={{ fontWeight: 500 }}>{formattedDate}</span>
            </div>
            <div style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '8px',
              marginTop: '4px'
            }}>
              <span>🕒</span>
              <span style={{ fontWeight: 500, color: '#1890ff' }}>
                {formattedTime}
              </span>
            </div>
          </div>
        );
      },
    },
    {
      title: "Your Phone",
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
      render: (text) => {
        let color = "default";
        if (text === "approved") color = "green";
        if (text === "ready-to-contact") color = "blue";
        if (text === "completed") color = "purple";
        if (text === "reject") color = "red";
        if (text === "pending") color = "gold";

        return <Tag color={color}>{text.toUpperCase()}</Tag>;
      },
    },
    {
      title: "Doctor Response",
      dataIndex: "contactMethod",
      render: (text, record) => {
        if (record.status === "approved") {
          return (
            <div>
              <div style={{ color: "#52c41a" }}>✅ Appointment Confirmed</div>
              <div>
                <strong>Time:</strong>{" "}
                {record.time
                  ? moment(record.time, ["HH:mm", "hh:mm A"]).format("hh:mm A")
                  : "Not Set"}
              </div>
              <div style={{ color: "#666" }}>Doctor will contact you soon</div>
            </div>
          );
        }

        if (record.status === "ready-to-contact") {
          return (
            <div>
              <div style={{ color: "#1890ff", fontWeight: "bold" }}>
                📞 Doctor Ready!
              </div>
              <div>
                <strong>Method:</strong>{" "}
                {record.contactMethod || "Not specified"}
              </div>
              {record.contactTime && (
                <div>
                  <strong>Time:</strong>{" "}
                  {moment(record.contactTime, ["HH:mm", "hh:mm A"]).format(
                    "hh:mm A"
                  )}
                </div>
              )}
              {record.doctorNotes && (
                <Alert
                  message="Doctor's Note"
                  description={record.doctorNotes}
                  type="info"
                  style={{ marginTop: "10px" }}
                  showIcon
                />
              )}
            </div>
          );
        }

        if (record.status === "completed") {
          return (
            <div style={{ color: "#722ed1" }}>
              <div>✅ Completed</div>
              {record.contactMethod && (
                <div style={{ fontSize: "12px" }}>
                  via {record.contactMethod}
                </div>
              )}
            </div>
          );
        }

        if (record.status === "reject") {
          return <span style={{ color: "red" }}>❌ Rejected by Doctor</span>;
        }

        // For pending or any other unknown status
        return (
          <div style={{ color: "#faad14" }}>
            ⏳ Waiting for doctor confirmation
          </div>
        );
      },
    },
  ];

  return (
    <Layout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ margin: 0 }}>My Appointments</h1>
        <div style={{ 
          fontSize: '14px', 
          color: '#666',
          backgroundColor: '#f0f2f5',
          padding: '5px 10px',
          borderRadius: '4px',
          fontWeight: 500
        }}>
          Last Updated: {currentTime}
        </div>
      </div>

      <Table
        columns={columns}
        dataSource={appointments}
        scroll={{ x: true }}
        rowKey={(record) => record._id}
      />
    </Layout>
  );
};

export default Appointments;
