import React, { useState } from "react";
import Layout from "./../components/Layout";
import { message, Tabs, Button, Badge, Empty, Card, Space } from "antd";
import { 
  BellOutlined, 
  CheckOutlined, 
  DeleteOutlined, 
  ClockCircleOutlined,
  UserOutlined,
  MedicineBoxOutlined,
  CalendarOutlined 
} from "@ant-design/icons";
import { useSelector, useDispatch } from "react-redux";
import { showLoading, hideLoading } from "../redux/features/alertSlice";
import { setUser } from "../redux/features/userSlice";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const NotificationPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.user);
  const [activeTab, setActiveTab] = useState("1");

  // Get icon based on notification type
  const getNotificationIcon = (type) => {
    switch (type) {
      case "apply-doctor-request":
        return <MedicineBoxOutlined style={{ fontSize: "20px", color: "#1890ff" }} />;
      case "appointment-request":
        return <CalendarOutlined style={{ fontSize: "20px", color: "#52c41a" }} />;
      case "appointment-approved":
        return <CheckOutlined style={{ fontSize: "20px", color: "#52c41a" }} />;
      default:
        return <BellOutlined style={{ fontSize: "20px", color: "#faad14" }} />;
    }
  };

  // Refresh user data after marking as read
  const refreshUserData = async () => {
    try {
      const res = await axios.post(
        "/api/v1/user/getUserData",
        { token: localStorage.getItem("token") },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (res.data.success) {
        dispatch(setUser(res.data.data));
      }
    } catch (error) {
      console.log(error);
    }
  };

  // Handle read notification
  const handleMarkAllRead = async () => {
    try {
      dispatch(showLoading());
      const res = await axios.post(
        "/api/v1/user/get-all-notification",
        {
          userId: user._id,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      dispatch(hideLoading());
      if (res.data.success) {
        message.success(res.data.message);
        await refreshUserData();
        setActiveTab("2"); // Switch to read tab
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      dispatch(hideLoading());
      console.log(error);
      message.error("Something went wrong");
    }
  };

  // Delete notifications
  const handleDeleteAllRead = async () => {
    try {
      dispatch(showLoading());
      const res = await axios.post(
        "/api/v1/user/delete-all-notification",
        { userId: user._id },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      dispatch(hideLoading());
      if (res.data.success) {
        message.success(res.data.message);
        await refreshUserData();
      } else {
        message.error(res.data.message);
      }
    } catch (error) {
      dispatch(hideLoading());
      console.log(error);
      message.error("Something went wrong in notifications");
    }
  };

  return (
    <Layout>
      <div style={{ padding: "20px" }}>
        {/* Header */}
        <div style={{ marginBottom: "30px" }}>
          <h1 style={{ marginBottom: "10px" }}>
            <BellOutlined /> Notifications
          </h1>
          <p style={{ color: "#666" }}>
            Stay updated with your appointments and system notifications
          </p>
        </div>

        {/* Stats */}
        <Space size="large" style={{ marginBottom: "20px" }}>
          <Badge count={user?.notifcation?.length || 0} showZero>
            <Button type="text">
              Unread Notifications
            </Button>
          </Badge>
          <Badge count={user?.seennotification?.length || 0} showZero color="green">
            <Button type="text">
              Read Notifications
            </Button>
          </Badge>
        </Space>

        {/* Tabs */}
        <Tabs 
          activeKey={activeTab} 
          onChange={setActiveTab}
          size="large"
        >
          <Tabs.TabPane
            tab={
              <span>
                <BellOutlined />
                Unread ({user?.notifcation?.length || 0})
              </span>
            }
            key="1"
          >
            <div style={{ marginBottom: "20px", textAlign: "right" }}>
              <Button
                type="primary"
                icon={<CheckOutlined />}
                onClick={handleMarkAllRead}
                disabled={!user?.notifcation?.length}
              >
                Mark All as Read
              </Button>
            </div>

            {user?.notifcation?.length > 0 ? (
              <div>
                {user.notifcation.map((notification, index) => (
                  <Card
                    key={index}
                    hoverable
                    style={{
                      marginBottom: "15px",
                      borderLeft: "4px solid #1890ff",
                      backgroundColor: "#f0f7ff"
                    }}
                    onClick={() => navigate(notification.onClickPath)}
                  >
                    <div style={{ display: "flex", alignItems: "start", gap: "15px" }}>
                      <div style={{ marginTop: "5px" }}>
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ 
                          margin: 0, 
                          fontSize: "15px", 
                          fontWeight: "500",
                          color: "#1890ff" 
                        }}>
                          {notification.message}
                        </p>
                        {notification.data?.name && (
                          <p style={{ margin: "5px 0 0 0", color: "#666", fontSize: "13px" }}>
                            <UserOutlined /> {notification.data.name}
                          </p>
                        )}
                        <p style={{ margin: "5px 0 0 0", color: "#999", fontSize: "12px" }}>
                          <ClockCircleOutlined /> Just now
                        </p>
                      </div>
                      <div>
                        <span style={{
                          backgroundColor: "#1890ff",
                          color: "white",
                          padding: "2px 8px",
                          borderRadius: "10px",
                          fontSize: "11px",
                          fontWeight: "bold"
                        }}>
                          NEW
                        </span>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description={
                  <span style={{ color: "#999" }}>
                    No unread notifications
                  </span>
                }
              />
            )}
          </Tabs.TabPane>

          <Tabs.TabPane
            tab={
              <span>
                <CheckOutlined />
                Read ({user?.seennotification?.length || 0})
              </span>
            }
            key="2"
          >
            <div style={{ marginBottom: "20px", textAlign: "right" }}>
              <Button
                type="primary"
                danger
                icon={<DeleteOutlined />}
                onClick={handleDeleteAllRead}
                disabled={!user?.seennotification?.length}
              >
                Delete All Read
              </Button>
            </div>

            {user?.seennotification?.length > 0 ? (
              <div>
                {user.seennotification.map((notification, index) => (
                  <Card
                    key={index}
                    hoverable
                    style={{
                      marginBottom: "15px",
                      borderLeft: "4px solid #52c41a",
                      backgroundColor: "#f6ffed"
                    }}
                    onClick={() => navigate(notification.onClickPath)}
                  >
                    <div style={{ display: "flex", alignItems: "start", gap: "15px" }}>
                      <div style={{ marginTop: "5px" }}>
                        {getNotificationIcon(notification.type)}
                      </div>
                      <div style={{ flex: 1 }}>
                        <p style={{ 
                          margin: 0, 
                          fontSize: "15px", 
                          fontWeight: "400",
                          color: "#52c41a" 
                        }}>
                          {notification.message}
                        </p>
                        {notification.data?.name && (
                          <p style={{ margin: "5px 0 0 0", color: "#666", fontSize: "13px" }}>
                            <UserOutlined /> {notification.data.name}
                          </p>
                        )}
                        <p style={{ margin: "5px 0 0 0", color: "#999", fontSize: "12px" }}>
                          <ClockCircleOutlined /> Read
                        </p>
                      </div>
                      <div>
                        <CheckOutlined style={{ color: "#52c41a", fontSize: "18px" }} />
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Empty
                image={Empty.PRESENTED_IMAGE_SIMPLE}
                description={
                  <span style={{ color: "#999" }}>
                    No read notifications
                  </span>
                }
              />
            )}
          </Tabs.TabPane>
        </Tabs>
      </div>
    </Layout>
  );
};

export default NotificationPage;