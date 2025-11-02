import React, { useState, useEffect } from "react";
import axios from "axios";
import Layout from "./../components/Layout";
import { Table, message, Input } from "antd";
import moment from "moment";

const Patients = () => {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [currentTime, setCurrentTime] = useState(moment().format('DD-MM-YYYY hh:mm A'));

  // Update time every minute
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(moment().format('DD-MM-YYYY hh:mm A'));
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  // Get all patients who have booked appointments
  const getPatients = async () => {
    try {
      setLoading(true);
      const res = await axios.get("/api/v1/user/all-patients", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setLoading(false);
      if (res.data.success) {
        setPatients(res.data.data);
      }
    } catch (error) {
      setLoading(false);
      console.log(error);
      message.error("Error fetching patients");
    }
  };

  useEffect(() => {
    getPatients();
  }, []);

  // Filter patients based on search
  const filteredPatients = patients.filter((patient) => {
    const searchLower = searchText.toLowerCase();
    return (
      patient.name?.toLowerCase().includes(searchLower) ||
      patient.email?.toLowerCase().includes(searchLower) ||
      patient.phone?.toLowerCase().includes(searchLower) ||
      patient.doctorName?.toLowerCase().includes(searchLower)
    );
  });

  // Columns for table
  const columns = [
    {
      title: "Patient Name",
      dataIndex: "name",
      key: "name",
      render: (text) => <strong>{text}</strong>,
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Phone",
      dataIndex: "phone",
      key: "phone",
      render: (text) => (
        <span style={{ color: "#1890ff" }}>
          📞 {text || "Not provided"}
        </span>
      ),
    },
    {
      title: "Doctor Booked",
      dataIndex: "doctorName",
      key: "doctorName",
      render: (text) => <span>{text}</span>,
    },
    {
      title: "Appointment Date",
      dataIndex: "appointmentDate",
      key: "appointmentDate",
      render: (text) => {
        if (!text) return "N/A";

        let formattedDate;
        try {
          if (text.includes("T")) {
            formattedDate = moment(text).format("DD-MM-YYYY");
          } else {
            formattedDate = moment(text, ["DD-MM-YYYY", "YYYY-MM-DD"]).format("DD-MM-YYYY");
          }

          return (
            <span style={{ fontWeight: "500", color: "#52c41a" }}>
              📅 {formattedDate}
            </span>
          );
        } catch (error) {
          console.error("Date formatting error:", error);
          return "Invalid Date";
        }
      },
    },
    {
      title: "Appointment Time",
      dataIndex: "appointmentTime",
      key: "appointmentTime",
      render: (text, record) => {
        console.log("🕐 Patient Time Data:", {
          time: text,
          date: record.appointmentDate,
          timeType: typeof text
        });

        // If no time provided
        if (!text) {
          return (
            <span style={{ color: "#faad14" }}>
              ⏳ Not Set
            </span>
          );
        }

        // Format time properly
        let formattedTime;
        try {
          // If it's an ISO string with T
          if (typeof text === 'string' && text.includes("T")) {
            formattedTime = moment(text).format("hh:mm A");
          } 
          // If it's in HH:mm format (e.g., "14:30")
          else if (typeof text === 'string' && text.includes(":")) {
            const timeMoment = moment(text, "HH:mm");
            if (timeMoment.isValid()) {
              formattedTime = timeMoment.format("hh:mm A");
            } else {
              formattedTime = "Invalid Time";
            }
          }
          // If time is stored as part of the date ISO string
          else if (record.appointmentDate && record.appointmentDate.includes && record.appointmentDate.includes("T")) {
            formattedTime = moment(record.appointmentDate).format("hh:mm A");
          }
          else {
            formattedTime = text; // Display as-is if can't parse
          }

          console.log("✅ Formatted Time:", formattedTime);

          return (
            <span style={{ fontWeight: "500", color: "#1890ff" }}>
              🕐 {formattedTime}
            </span>
          );
        } catch (error) {
          console.error("Time formatting error:", error);
          return (
            <span style={{ color: "#ff4d4f" }}>
              ❌ Error
            </span>
          );
        }
      },
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (text) => {
        let color = "orange";
        if (text === "approved") color = "green";
        if (text === "reject") color = "red";
        if (text === "completed") color = "blue";
        return (
          <span
            style={{
              padding: "4px 12px",
              borderRadius: "4px",
              backgroundColor: color,
              color: "white",
              textTransform: "capitalize",
            }}
          >
            {text}
          </span>
        );
      },
    },
    {
      title: "Total Appointments",
      dataIndex: "totalAppointments",
      key: "totalAppointments",
      render: (text) => (
        <span
          style={{
            padding: "4px 12px",
            borderRadius: "4px",
            backgroundColor: "#1890ff",
            color: "white",
          }}
        >
          {text}
        </span>
      ),
    },
  ];

  return (
    <Layout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h1 style={{ margin: 0 }}>Patients List</h1>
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
      <div style={{ padding: "20px" }}>
        <h1 style={{ marginBottom: "20px" }}>All Patients</h1>
        <p style={{ marginBottom: "20px", color: "#666" }}>
          List of all patients who have booked appointments
        </p>

        {/* Search Box */}
        <Input.Search
          placeholder="Search by patient name, email, phone, or doctor name..."
          allowClear
          size="large"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          style={{ marginBottom: "20px", maxWidth: "600px" }}
        />

        {/* Stats */}
        <div style={{ marginBottom: "20px" }}>
          <span
            style={{
              padding: "8px 16px",
              backgroundColor: "#f0f0f0",
              borderRadius: "4px",
              marginRight: "10px",
            }}
          >
            📊 Total Patients: <strong>{patients.length}</strong>
          </span>
          <span
            style={{
              padding: "8px 16px",
              backgroundColor: "#f0f0f0",
              borderRadius: "4px",
            }}
          >
            🔍 Filtered: <strong>{filteredPatients.length}</strong>
          </span>
        </div>

        {/* Table */}
        <Table
          columns={columns}
          dataSource={filteredPatients}
          loading={loading}
          rowKey={(record) => record._id}
          pagination={{
            pageSize: 10,
            showTotal: (total) => `Total ${total} patients`,
          }}
          scroll={{ x: 1000 }}
        />
      </div>
    </Layout>
  );
};

export default Patients;
