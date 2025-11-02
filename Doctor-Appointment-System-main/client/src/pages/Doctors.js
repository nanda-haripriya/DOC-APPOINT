import React, { useEffect, useState } from "react";
import axios from "axios";
import Layout from "./../components/Layout";
import { Row, message, Empty, Spin, Input } from "antd";
import DoctorList from "../components/DoctorList";
import { SearchOutlined } from "@ant-design/icons";

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Get all approved doctors
  const getAllDoctors = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        "/api/v1/user/getAllDoctors",
        {
          headers: {
            Authorization: "Bearer " + localStorage.getItem("token"),
          },
        }
      );
      if (res.data.success) {
        setDoctors(res.data.data);
        setFilteredDoctors(res.data.data);
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      console.log(error);
      message.error("Failed to fetch doctors");
    } finally {
      setLoading(false);
    }
  };

  // Filter doctors based on search
  const handleSearch = (value) => {
    setSearchTerm(value);
    if (value.trim() === "") {
      setFilteredDoctors(doctors);
    } else {
      const filtered = doctors.filter((doctor) =>
        doctor.firstName.toLowerCase().includes(value.toLowerCase()) ||
        doctor.lastName.toLowerCase().includes(value.toLowerCase()) ||
        doctor.specialization.toLowerCase().includes(value.toLowerCase())
      );
      setFilteredDoctors(filtered);
    }
  };

  useEffect(() => {
    getAllDoctors();
  }, []);

  return (
    <Layout>
      <div style={{ padding: "20px" }}>
        <h1 className="text-center" style={{ marginBottom: "10px" }}>
          Find Your Doctor
        </h1>
        <p className="text-center" style={{ marginBottom: "30px", color: "#666" }}>
          Browse through our list of qualified and experienced doctors
        </p>

        {/* Search Bar */}
        <div style={{ maxWidth: "600px", margin: "0 auto 30px" }}>
          <Input
            size="large"
            placeholder="Search by doctor name or specialization..."
            prefix={<SearchOutlined />}
            value={searchTerm}
            onChange={(e) => handleSearch(e.target.value)}
            allowClear
          />
        </div>

        {/* Doctor Count */}
        {!loading && filteredDoctors.length > 0 && (
          <p style={{ marginBottom: "20px", color: "#888" }}>
            Showing {filteredDoctors.length} doctor{filteredDoctors.length !== 1 ? "s" : ""}
          </p>
        )}

        {loading ? (
          <div style={{ textAlign: "center", padding: "50px" }}>
            <Spin size="large" tip="Loading doctors..." />
          </div>
        ) : filteredDoctors && filteredDoctors.length > 0 ? (
          <Row gutter={[16, 16]}>
            {filteredDoctors.map((doctor) => (
              <DoctorList key={doctor._id} doctor={doctor} />
            ))}
          </Row>
        ) : searchTerm ? (
          <Empty
            description={
              <span>
                <h3>No Doctors Found</h3>
                <p>No doctors match your search "{searchTerm}"</p>
                <p style={{ color: "#888" }}>Try searching with different keywords</p>
              </span>
            }
            style={{
              marginTop: "50px",
              padding: "50px",
              backgroundColor: "#f5f5f5",
              borderRadius: "10px",
            }}
          />
        ) : (
          <Empty
            description={
              <span>
                <h3>No Doctors Available Yet</h3>
                <p>There are currently no approved doctors in the system.</p>
              </span>
            }
            style={{
              marginTop: "50px",
              padding: "50px",
              backgroundColor: "#f5f5f5",
              borderRadius: "10px",
            }}
          />
        )}
      </div>
    </Layout>
  );
};

export default Doctors;
