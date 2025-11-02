import React from "react";
import Layout from "./../components/Layout";
import { useNavigate } from "react-router-dom";
import { Card, Button, Descriptions, Badge } from "antd";
import { useSelector } from "react-redux";
import { UserOutlined, SafetyCertificateOutlined, BellOutlined } from "@ant-design/icons";

const Profile = () => {
  const { user } = useSelector((state) => state.user);
  const navigate = useNavigate();

  return (
    <Layout>
      <div style={{ padding: "20px" }}>
        <h1 style={{ marginBottom: "30px" }}>My Profile</h1>

        <Card
          style={{ maxWidth: "800px" }}
          title={
            <span>
              <UserOutlined style={{ marginRight: "10px" }} />
              User Information
            </span>
          }
        >
          <Descriptions bordered column={1} size="middle">
            <Descriptions.Item label="Name">
              <strong>{user?.name}</strong>
            </Descriptions.Item>
            <Descriptions.Item label="Email">
              {user?.email}
            </Descriptions.Item>
            <Descriptions.Item label="Account Type">
              <Badge
                status={user?.isAdmin ? "success" : user?.isDoctor ? "processing" : "default"}
                text={
                  user?.isAdmin
                    ? "Admin"
                    : user?.isDoctor
                    ? "Doctor"
                    : "User"
                }
              />
            </Descriptions.Item>
            <Descriptions.Item label="Notifications">
              <Badge count={user?.notifcation?.length || 0} showZero>
                <BellOutlined style={{ fontSize: "20px" }} />
              </Badge>
            </Descriptions.Item>
          </Descriptions>

          <div style={{ marginTop: "30px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
            {user?.isDoctor && (
              <Button
                type="primary"
                icon={<SafetyCertificateOutlined />}
                onClick={() => navigate(`/doctor/profile/${user._id}`)}
              >
                Manage Doctor Profile
              </Button>
            )}

            {user?.isAdmin && (
              <Button
                type="primary"
                onClick={() => navigate("/admin/doctors")}
              >
                Manage System
              </Button>
            )}

            <Button onClick={() => navigate("/appointments")}>
              View My Appointments
            </Button>

            <Button onClick={() => navigate("/notification")}>
              View Notifications
            </Button>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default Profile;
