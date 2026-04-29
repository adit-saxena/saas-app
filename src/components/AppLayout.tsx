"use client";

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  Layout,
  Menu,
  Avatar,
  Dropdown,
  Badge,
  Button,
  Typography,
  Space,
  Tooltip,
} from "antd";
import {
  DashboardOutlined,
  ProjectOutlined,
  CheckSquareOutlined,
  TeamOutlined,
  SettingOutlined,
  BellOutlined,
  SearchOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  LogoutOutlined,
  UserOutlined,
  ThunderboltOutlined,
  TableOutlined,
  ReadOutlined,
} from "@ant-design/icons";
import type { ReactNode } from "react";

const { Header, Sider, Content } = Layout;
const { Text } = Typography;

const menuItems = [
  { key: "/", icon: <DashboardOutlined />, label: "Dashboard" },
  { key: "/projects", icon: <ProjectOutlined />, label: "Projects" },
  { key: "/tasks", icon: <CheckSquareOutlined />, label: "Tasks" },
  { key: "/team", icon: <TeamOutlined />, label: "Team" },
  { key: "/editable-table", icon: <TableOutlined />, label: "Data Table" },
  { key: "/settings", icon: <SettingOutlined />, label: "Settings" },
  { key: "/principles", icon: <ReadOutlined />, label: "Design Principles" },
];

const userMenuItems = [
  { key: "profile", icon: <UserOutlined />, label: "My Profile" },
  { key: "settings", icon: <SettingOutlined />, label: "Account Settings" },
  { type: "divider" as const },
  { key: "logout", icon: <LogoutOutlined />, label: "Sign Out", danger: true },
];

export default function AppLayout({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        width={240}
        style={{
          background: "#0f172a",
          position: "fixed",
          left: 0,
          top: 0,
          bottom: 0,
          zIndex: 100,
          overflow: "auto",
        }}
      >
        <div
          style={{
            padding: collapsed ? "20px 12px" : "20px 24px",
            borderBottom: "1px solid rgba(255,255,255,0.08)",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <ThunderboltOutlined style={{ color: "#fff", fontSize: 16 }} />
          </div>
          {!collapsed && (
            <Text
              strong
              style={{ color: "#fff", fontSize: 16, letterSpacing: "-0.3px" }}
            >
              TaskFlow
            </Text>
          )}
        </div>

        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[pathname]}
          items={menuItems}
          onClick={({ key }) => router.push(key)}
          style={{
            background: "transparent",
            border: "none",
            marginTop: 8,
          }}
        />

        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: collapsed ? "16px 12px" : "16px 24px",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <Avatar
            size={32}
            style={{ background: "#6366f1", flexShrink: 0 }}
          >
            AS
          </Avatar>
          {!collapsed && (
            <div style={{ overflow: "hidden" }}>
              <Text
                style={{
                  color: "#fff",
                  fontSize: 13,
                  display: "block",
                  lineHeight: "18px",
                }}
                ellipsis
              >
                Adit Saxena
              </Text>
              <Text style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>
                Admin
              </Text>
            </div>
          )}
        </div>
      </Sider>

      <Layout style={{ marginLeft: collapsed ? 80 : 240, transition: "margin 0.2s" }}>
        <Header
          style={{
            background: "#fff",
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #f0f0f0",
            position: "sticky",
            top: 0,
            zIndex: 99,
            height: 64,
          }}
        >
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{ fontSize: 16 }}
          />

          <Space size={8}>
            <Tooltip title="Search">
              <Button type="text" icon={<SearchOutlined />} shape="circle" />
            </Tooltip>
            <Tooltip title="Notifications">
              <Badge count={4} size="small">
                <Button type="text" icon={<BellOutlined />} shape="circle" />
              </Badge>
            </Tooltip>
            <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
              <Avatar
                style={{ background: "#6366f1", cursor: "pointer" }}
                size={36}
              >
                AS
              </Avatar>
            </Dropdown>
          </Space>
        </Header>

        <Content
          style={{
            background: "#f8fafc",
            minHeight: "calc(100vh - 64px)",
          }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  );
}
