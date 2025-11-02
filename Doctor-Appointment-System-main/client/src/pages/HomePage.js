import React from "react";
import Layout from "./../components/Layout";
import { Row, Col, Card, Button } from "antd";
import { useNavigate } from "react-router-dom";
import {
  UserOutlined,
  CalendarOutlined,
  MedicineBoxOutlined,
  SafetyOutlined,
  ClockCircleOutlined,
  PhoneOutlined,
} from "@ant-design/icons";

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <div style={{ padding: "20px" }}>
        {/* Hero Section */}
        <div
          style={{
            textAlign: "center",
            padding: "60px 20px",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            borderRadius: "15px",
            color: "white",
            marginBottom: "40px",
          }}
        >
          <h1 style={{ fontSize: "48px", marginBottom: "20px", color: "white" }}>
            Welcome to DocApp
          </h1>
          <h2 style={{ fontSize: "24px", fontWeight: "normal", marginBottom: "30px", color: "white" }}>
            Your Health, Our Priority
          </h2>
          <p style={{ fontSize: "18px", maxWidth: "800px", margin: "0 auto 30px", color: "white" }}>
            Book appointments with qualified doctors, manage your health records, and get
            expert medical consultation all in one place.
          </p>
          <Button
            type="primary"
            size="large"
            onClick={() => navigate("/doctors")}
            style={{
              height: "50px",
              fontSize: "18px",
              padding: "0 40px",
            }}
          >
            Find Doctors
          </Button>
        </div>

        {/* About Section */}
        <div style={{ marginBottom: "50px", textAlign: "center" }}>
          <h2 style={{ fontSize: "36px", marginBottom: "20px" }}>About Our Platform</h2>
          <p style={{ fontSize: "18px", color: "#666", maxWidth: "900px", margin: "0 auto", lineHeight: "1.8" }}>
            DocApp is a comprehensive healthcare management system that connects patients
            with qualified doctors. Our platform simplifies the appointment booking process,
            provides easy access to medical professionals, and ensures quality healthcare
            delivery. Whether you need a routine checkup or specialized treatment, we're
            here to help you every step of the way.
          </p>
        </div>

        {/* Features Section */}
        <div style={{ marginBottom: "50px" }}>
          <h2 style={{ fontSize: "36px", marginBottom: "40px", textAlign: "center" }}>
            Why Choose DocApp?
          </h2>
          <Row gutter={[24, 24]}>
            <Col xs={24} sm={12} md={8}>
              <Card
                hoverable
                style={{ textAlign: "center", height: "100%" }}
              >
                <UserOutlined style={{ fontSize: "48px", color: "#667eea", marginBottom: "20px" }} />
                <h3 style={{ fontSize: "20px", marginBottom: "15px" }}>Qualified Doctors</h3>
                <p style={{ color: "#666", fontSize: "16px" }}>
                  Access to verified and experienced doctors across various specializations
                </p>
              </Card>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Card
                hoverable
                style={{ textAlign: "center", height: "100%" }}
              >
                <CalendarOutlined style={{ fontSize: "48px", color: "#667eea", marginBottom: "20px" }} />
                <h3 style={{ fontSize: "20px", marginBottom: "15px" }}>Easy Booking</h3>
                <p style={{ color: "#666", fontSize: "16px" }}>
                  Book appointments online 24/7 with just a few clicks
                </p>
              </Card>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Card
                hoverable
                style={{ textAlign: "center", height: "100%" }}
              >
                <MedicineBoxOutlined style={{ fontSize: "48px", color: "#667eea", marginBottom: "20px" }} />
                <h3 style={{ fontSize: "20px", marginBottom: "15px" }}>Multiple Specializations</h3>
                <p style={{ color: "#666", fontSize: "16px" }}>
                  Find specialists in cardiology, pediatrics, dermatology, and more
                </p>
              </Card>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Card
                hoverable
                style={{ textAlign: "center", height: "100%" }}
              >
                <SafetyOutlined style={{ fontSize: "48px", color: "#667eea", marginBottom: "20px" }} />
                <h3 style={{ fontSize: "20px", marginBottom: "15px" }}>Secure & Private</h3>
                <p style={{ color: "#666", fontSize: "16px" }}>
                  Your health data is protected with industry-standard security
                </p>
              </Card>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Card
                hoverable
                style={{ textAlign: "center", height: "100%" }}
              >
                <ClockCircleOutlined style={{ fontSize: "48px", color: "#667eea", marginBottom: "20px" }} />
                <h3 style={{ fontSize: "20px", marginBottom: "15px" }}>Flexible Timings</h3>
                <p style={{ color: "#666", fontSize: "16px" }}>
                  Choose from available time slots that fit your schedule
                </p>
              </Card>
            </Col>
            <Col xs={24} sm={12} md={8}>
              <Card
                hoverable
                style={{ textAlign: "center", height: "100%" }}
              >
                <PhoneOutlined style={{ fontSize: "48px", color: "#667eea", marginBottom: "20px" }} />
                <h3 style={{ fontSize: "20px", marginBottom: "15px" }}>24/7 Support</h3>
                <p style={{ color: "#666", fontSize: "16px" }}>
                  Get help anytime with our dedicated customer support team
                </p>
              </Card>
            </Col>
          </Row>
        </div>

        {/* How It Works Section */}
        <div
          style={{
            backgroundColor: "#f7f9fc",
            padding: "50px 20px",
            borderRadius: "15px",
            marginBottom: "50px",
          }}
        >
          <h2 style={{ fontSize: "36px", marginBottom: "40px", textAlign: "center" }}>
            How It Works
          </h2>
          <Row gutter={[32, 32]} justify="center">
            <Col xs={24} sm={12} md={6}>
              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    backgroundColor: "#667eea",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "28px",
                    fontWeight: "bold",
                    margin: "0 auto 20px",
                  }}
                >
                  1
                </div>
                <h3 style={{ fontSize: "18px", marginBottom: "10px" }}>Register</h3>
                <p style={{ color: "#666" }}>Create your account in minutes</p>
              </div>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    backgroundColor: "#667eea",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "28px",
                    fontWeight: "bold",
                    margin: "0 auto 20px",
                  }}
                >
                  2
                </div>
                <h3 style={{ fontSize: "18px", marginBottom: "10px" }}>Find Doctor</h3>
                <p style={{ color: "#666" }}>Browse and select your doctor</p>
              </div>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    backgroundColor: "#667eea",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "28px",
                    fontWeight: "bold",
                    margin: "0 auto 20px",
                  }}
                >
                  3
                </div>
                <h3 style={{ fontSize: "18px", marginBottom: "10px" }}>Book Appointment</h3>
                <p style={{ color: "#666" }}>Choose date and time</p>
              </div>
            </Col>
            <Col xs={24} sm={12} md={6}>
              <div style={{ textAlign: "center" }}>
                <div
                  style={{
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    backgroundColor: "#667eea",
                    color: "white",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "28px",
                    fontWeight: "bold",
                    margin: "0 auto 20px",
                  }}
                >
                  4
                </div>
                <h3 style={{ fontSize: "18px", marginBottom: "10px" }}>Get Consultation</h3>
                <p style={{ color: "#666" }}>Meet your doctor at scheduled time</p>
              </div>
            </Col>
          </Row>
        </div>

        {/* Call to Action */}
        <div
          style={{
            textAlign: "center",
            padding: "50px 20px",
            backgroundColor: "#667eea",
            borderRadius: "15px",
            color: "white",
          }}
        >
          <h2 style={{ fontSize: "36px", marginBottom: "20px", color: "white" }}>
            Ready to Get Started?
          </h2>
          <p style={{ fontSize: "18px", marginBottom: "30px", color: "white" }}>
            Join thousands of satisfied patients who trust DocApp for their healthcare needs
          </p>
          <Button
            type="primary"
            size="large"
            onClick={() => navigate("/doctors")}
            style={{
              height: "50px",
              fontSize: "18px",
              padding: "0 40px",
              backgroundColor: "white",
              color: "#667eea",
              border: "none",
            }}
          >
            Browse Doctors Now
          </Button>
        </div>
      </div>
    </Layout>
  );
};

export default HomePage;