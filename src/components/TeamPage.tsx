"use client";

import { useState } from "react";
import {
  Card,
  Typography,
  Button,
  Tag,
  Space,
  Avatar,
  Row,
  Col,
  Input,
  Modal,
  Form,
  Select,
  Statistic,
  Divider,
  Tooltip,
  Dropdown,
} from "antd";
import {
  PlusOutlined,
  SearchOutlined,
  MailOutlined,
  MoreOutlined,
  EditOutlined,
  UserDeleteOutlined,
  TeamOutlined,
  CrownOutlined,
  UserOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;

interface Member {
  key: string;
  name: string;
  role: string;
  email: string;
  department: string;
  status: "Active" | "Away" | "Offline";
  projects: number;
  tasks: number;
  initials: string;
  color: string;
}

const members: Member[] = [
  { key: "1", name: "Alice Chen", role: "Lead Designer", email: "alice@taskflow.io", department: "Design", status: "Active", projects: 4, tasks: 12, initials: "AC", color: "#6366f1" },
  { key: "2", name: "Bob Martinez", role: "Frontend Engineer", email: "bob@taskflow.io", department: "Engineering", status: "Active", projects: 3, tasks: 8, initials: "BM", color: "#10b981" },
  { key: "3", name: "Carol Wu", role: "Product Manager", email: "carol@taskflow.io", department: "Product", status: "Away", projects: 6, tasks: 5, initials: "CW", color: "#f59e0b" },
  { key: "4", name: "Dave Patel", role: "Backend Engineer", email: "dave@taskflow.io", department: "Engineering", status: "Active", projects: 2, tasks: 15, initials: "DP", color: "#3b82f6" },
  { key: "5", name: "Eve Johnson", role: "iOS Developer", email: "eve@taskflow.io", department: "Engineering", status: "Offline", projects: 2, tasks: 7, initials: "EJ", color: "#8b5cf6" },
  { key: "6", name: "Frank Kim", role: "Security Engineer", email: "frank@taskflow.io", department: "Engineering", status: "Active", projects: 2, tasks: 9, initials: "FK", color: "#ef4444" },
  { key: "7", name: "Grace Liu", role: "UX Researcher", email: "grace@taskflow.io", department: "Design", status: "Active", projects: 3, tasks: 6, initials: "GL", color: "#06b6d4" },
  { key: "8", name: "Henry Park", role: "DevOps Engineer", email: "henry@taskflow.io", department: "Engineering", status: "Away", projects: 1, tasks: 4, initials: "HP", color: "#84cc16" },
  { key: "9", name: "Iris Torres", role: "Data Engineer", email: "iris@taskflow.io", department: "Data", status: "Active", projects: 1, tasks: 11, initials: "IT", color: "#f97316" },
  { key: "10", name: "Jack Brown", role: "Analytics Lead", email: "jack@taskflow.io", department: "Data", status: "Active", projects: 1, tasks: 3, initials: "JB", color: "#ec4899" },
];

const statusDot: Record<string, string> = { Active: "#10b981", Away: "#f59e0b", Offline: "#94a3b8" };

const roleIcon: Record<string, React.ReactNode> = {
  Lead: <CrownOutlined style={{ color: "#f59e0b", fontSize: 11 }} />,
};

export default function TeamPage() {
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState("All");
  const [inviteOpen, setInviteOpen] = useState(false);
  const [form] = Form.useForm();

  const departments = ["All", ...Array.from(new Set(members.map((m) => m.department)))];

  const filtered = members.filter((m) => {
    const matchSearch = m.name.toLowerCase().includes(search.toLowerCase()) || m.role.toLowerCase().includes(search.toLowerCase());
    const matchDept = deptFilter === "All" || m.department === deptFilter;
    return matchSearch && matchDept;
  });

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <Title level={3} style={{ margin: 0 }}>Team</Title>
          <Text type="secondary">{members.length} members across {departments.length - 1} departments</Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setInviteOpen(true)}>
          Invite Member
        </Button>
      </div>

      <Row gutter={[12, 12]} style={{ marginBottom: 24 }}>
        {[
          { label: "Total Members", value: members.length, icon: <TeamOutlined />, color: "#6366f1", bg: "#eef2ff" },
          { label: "Active Now", value: members.filter((m) => m.status === "Active").length, icon: <UserOutlined />, color: "#10b981", bg: "#ecfdf5" },
          { label: "Departments", value: departments.length - 1, icon: <CrownOutlined />, color: "#f59e0b", bg: "#fffbeb" },
        ].map((s) => (
          <Col xs={24} sm={8} key={s.label}>
            <Card bordered={false} style={{ borderRadius: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", color: s.color, fontSize: 18 }}>
                  {s.icon}
                </div>
                <Statistic title={<Text type="secondary" style={{ fontSize: 12 }}>{s.label}</Text>} value={s.value} valueStyle={{ fontSize: 24, fontWeight: 700 }} />
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Card bordered={false} style={{ borderRadius: 12 }}>
        <Space style={{ marginBottom: 16, flexWrap: "wrap" }}>
          <Input
            placeholder="Search members..."
            prefix={<SearchOutlined style={{ color: "#94a3b8" }} />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: 240 }}
            allowClear
          />
          <Select
            value={deptFilter}
            onChange={setDeptFilter}
            style={{ width: 160 }}
            options={departments.map((d) => ({ value: d, label: d }))}
          />
        </Space>

        <Row gutter={[12, 12]}>
          {filtered.map((m) => (
            <Col xs={24} sm={12} lg={8} xl={6} key={m.key}>
              <Card
                bordered={false}
                style={{ borderRadius: 10, border: "1px solid #f0f0f0" }}
                styles={{ body: { padding: 16 } }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ position: "relative", display: "inline-block" }}>
                    <Avatar size={48} style={{ background: m.color, fontWeight: 600 }}>
                      {m.initials}
                    </Avatar>
                    <div style={{
                      position: "absolute",
                      bottom: 1,
                      right: 1,
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: statusDot[m.status],
                      border: "2px solid #fff",
                    }} />
                  </div>
                  <Dropdown
                    menu={{
                      items: [
                        { key: "edit", icon: <EditOutlined />, label: "Edit Member" },
                        { key: "mail", icon: <MailOutlined />, label: "Send Email" },
                        { type: "divider" },
                        { key: "remove", icon: <UserDeleteOutlined />, label: "Remove", danger: true },
                      ],
                    }}
                    trigger={["click"]}
                  >
                    <Button type="text" icon={<MoreOutlined />} size="small" />
                  </Dropdown>
                </div>

                <div style={{ marginTop: 10 }}>
                  <Space size={4}>
                    <Text strong style={{ fontSize: 14 }}>{m.name}</Text>
                    {m.role.startsWith("Lead") && roleIcon["Lead"]}
                  </Space>
                  <Text type="secondary" style={{ display: "block", fontSize: 12 }}>{m.role}</Text>
                </div>

                <Divider style={{ margin: "10px 0" }} />

                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  <Tag color="blue" style={{ fontSize: 11 }}>{m.department}</Tag>
                  <Tag color={m.status === "Active" ? "success" : m.status === "Away" ? "warning" : "default"} style={{ fontSize: 11 }}>
                    {m.status}
                  </Tag>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10 }}>
                  <Tooltip title="Projects">
                    <Text type="secondary" style={{ fontSize: 12 }}>📁 {m.projects} projects</Text>
                  </Tooltip>
                  <Tooltip title="Open Tasks">
                    <Text type="secondary" style={{ fontSize: 12 }}>✓ {m.tasks} tasks</Text>
                  </Tooltip>
                </div>

                <Button
                  type="text"
                  icon={<MailOutlined />}
                  size="small"
                  style={{ marginTop: 8, width: "100%", color: "#6366f1" }}
                  href={`mailto:${m.email}`}
                >
                  {m.email}
                </Button>
              </Card>
            </Col>
          ))}
        </Row>
      </Card>

      <Modal
        title="Invite Team Member"
        open={inviteOpen}
        onOk={() => form.validateFields().then(() => { form.resetFields(); setInviteOpen(false); })}
        onCancel={() => { setInviteOpen(false); form.resetFields(); }}
        okText="Send Invite"
        width={420}
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item name="email" label="Email Address" rules={[{ required: true, type: "email" }]}>
            <Input prefix={<MailOutlined />} placeholder="colleague@company.com" />
          </Form.Item>
          <Form.Item name="role" label="Role" rules={[{ required: true }]}>
            <Select
              placeholder="Select role"
              options={[
                { value: "admin", label: "Admin" },
                { value: "member", label: "Member" },
                { value: "viewer", label: "Viewer" },
              ]}
            />
          </Form.Item>
          <Form.Item name="department" label="Department">
            <Select
              placeholder="Select department"
              options={departments.slice(1).map((d) => ({ value: d, label: d }))}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
