"use client";

import { useState } from "react";
import {
  Card,
  Typography,
  Form,
  Input,
  Button,
  Switch,
  Select,
  Divider,
  Avatar,
  Row,
  Col,
  Tabs,
  Space,
  Tag,
  Alert,
  Upload,
  Table,
} from "antd";
import {
  UserOutlined,
  BellOutlined,
  LockOutlined,
  TeamOutlined,
  CreditCardOutlined,
  UploadOutlined,
  PlusOutlined,
} from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";

const { Title, Text } = Typography;

interface ApiKey {
  key: string;
  name: string;
  created: string;
  lastUsed: string;
  status: string;
}

const apiKeys: ApiKey[] = [
  { key: "1", name: "Production API Key", created: "Jan 15, 2025", lastUsed: "Apr 27, 2025", status: "Active" },
  { key: "2", name: "Development Key", created: "Mar 2, 2025", lastUsed: "Apr 26, 2025", status: "Active" },
  { key: "3", name: "CI/CD Pipeline", created: "Feb 10, 2025", lastUsed: "Apr 20, 2025", status: "Active" },
];

const apiCols: ColumnsType<ApiKey> = [
  { title: "Name", dataIndex: "name", render: (n) => <Text strong>{n}</Text> },
  { title: "Created", dataIndex: "created", render: (d) => <Text type="secondary">{d}</Text> },
  { title: "Last Used", dataIndex: "lastUsed", render: (d) => <Text type="secondary">{d}</Text> },
  { title: "Status", dataIndex: "status", render: (s) => <Tag color="success">{s}</Tag> },
  {
    title: "",
    key: "action",
    render: () => (
      <Space>
        <Button size="small">Regenerate</Button>
        <Button size="small" danger>Revoke</Button>
      </Space>
    ),
  },
];

function ProfileTab() {
  const [form] = Form.useForm();
  return (
    <div style={{ maxWidth: 560 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
        <Avatar size={72} style={{ background: "#6366f1", fontSize: 24, fontWeight: 600 }}>AS</Avatar>
        <div>
          <Upload accept="image/*" showUploadList={false}>
            <Button icon={<UploadOutlined />} size="small">Change Photo</Button>
          </Upload>
          <Text type="secondary" style={{ display: "block", fontSize: 12, marginTop: 4 }}>
            JPG, PNG or GIF. Max 2MB.
          </Text>
        </div>
      </div>
      <Form form={form} layout="vertical" initialValues={{ name: "Adit Saxena", email: "aditsaxena2004@gmail.com", role: "Admin", timezone: "Asia/Kolkata" }}>
        <Row gutter={12}>
          <Col span={12}>
            <Form.Item name="name" label="Full Name">
              <Input prefix={<UserOutlined />} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="email" label="Email Address">
              <Input prefix="@" />
            </Form.Item>
          </Col>
        </Row>
        <Row gutter={12}>
          <Col span={12}>
            <Form.Item name="role" label="Role">
              <Input disabled />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="timezone" label="Timezone">
              <Select options={["Asia/Kolkata", "UTC", "America/New_York", "Europe/London"].map((t) => ({ value: t, label: t }))} />
            </Form.Item>
          </Col>
        </Row>
        <Form.Item name="bio" label="Bio">
          <Input.TextArea rows={3} placeholder="Tell your team about yourself..." />
        </Form.Item>
        <Button type="primary">Save Changes</Button>
      </Form>
    </div>
  );
}

function NotificationsTab() {
  const notifications = [
    { key: "task_assigned", label: "Task Assigned", desc: "When a task is assigned to you", email: true, push: true },
    { key: "task_due", label: "Task Due Reminder", desc: "24h before a task is due", email: true, push: false },
    { key: "project_update", label: "Project Updates", desc: "Status changes on your projects", email: true, push: true },
    { key: "comments", label: "Comments & Mentions", desc: "When someone mentions you", email: false, push: true },
    { key: "weekly", label: "Weekly Summary", desc: "Your weekly activity digest", email: true, push: false },
  ];

  return (
    <div style={{ maxWidth: 560 }}>
      <Alert message="Changes are saved automatically" type="info" showIcon style={{ marginBottom: 20 }} />
      {notifications.map((n, i) => (
        <div key={n.key}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 0" }}>
            <div>
              <Text strong style={{ display: "block" }}>{n.label}</Text>
              <Text type="secondary" style={{ fontSize: 12 }}>{n.desc}</Text>
            </div>
            <Space size={16}>
              <div style={{ textAlign: "center" }}>
                <Text type="secondary" style={{ fontSize: 11, display: "block" }}>Email</Text>
                <Switch defaultChecked={n.email} size="small" />
              </div>
              <div style={{ textAlign: "center" }}>
                <Text type="secondary" style={{ fontSize: 11, display: "block" }}>Push</Text>
                <Switch defaultChecked={n.push} size="small" />
              </div>
            </Space>
          </div>
          {i < notifications.length - 1 && <Divider style={{ margin: 0 }} />}
        </div>
      ))}
    </div>
  );
}

function SecurityTab() {
  const [form] = Form.useForm();
  return (
    <div style={{ maxWidth: 480 }}>
      <Card title="Change Password" bordered={false} style={{ marginBottom: 16, background: "#f8fafc" }}>
        <Form form={form} layout="vertical">
          <Form.Item name="current" label="Current Password" rules={[{ required: true }]}>
            <Input.Password />
          </Form.Item>
          <Form.Item name="new" label="New Password" rules={[{ required: true, min: 8 }]}>
            <Input.Password />
          </Form.Item>
          <Form.Item name="confirm" label="Confirm New Password" rules={[{ required: true }]}>
            <Input.Password />
          </Form.Item>
          <Button type="primary" icon={<LockOutlined />}>Update Password</Button>
        </Form>
      </Card>

      <Card title="Two-Factor Authentication" bordered={false} style={{ background: "#f8fafc" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <Text strong>Authenticator App</Text>
            <Text type="secondary" style={{ display: "block", fontSize: 12 }}>Use an app like Google Authenticator</Text>
          </div>
          <Switch defaultChecked />
        </div>
        <Divider style={{ margin: "12px 0" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <Text strong>SMS Authentication</Text>
            <Text type="secondary" style={{ display: "block", fontSize: 12 }}>Receive codes via text message</Text>
          </div>
          <Switch />
        </div>
      </Card>
    </div>
  );
}

function BillingTab() {
  const plans = [
    { name: "Starter", price: "$0", features: ["5 projects", "3 team members", "1GB storage"], current: false },
    { name: "Pro", price: "$29/mo", features: ["Unlimited projects", "25 team members", "50GB storage", "Priority support"], current: true },
    { name: "Enterprise", price: "Custom", features: ["Unlimited everything", "SSO & SAML", "Custom integrations", "Dedicated support"], current: false },
  ];

  return (
    <div>
      <Row gutter={[12, 12]} style={{ marginBottom: 24 }}>
        {plans.map((p) => (
          <Col xs={24} md={8} key={p.name}>
            <Card
              bordered
              style={{
                borderRadius: 10,
                borderColor: p.current ? "#6366f1" : "#f0f0f0",
                borderWidth: p.current ? 2 : 1,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <Text strong style={{ fontSize: 16 }}>{p.name}</Text>
                {p.current && <Tag color="purple">Current</Tag>}
              </div>
              <Title level={2} style={{ margin: "8px 0 16px", color: "#6366f1" }}>{p.price}</Title>
              {p.features.map((f) => (
                <Text key={f} type="secondary" style={{ display: "block", fontSize: 12, marginBottom: 4 }}>✓ {f}</Text>
              ))}
              <Button
                type={p.current ? "default" : "primary"}
                disabled={p.current}
                style={{ width: "100%", marginTop: 16 }}
              >
                {p.current ? "Current Plan" : p.name === "Enterprise" ? "Contact Sales" : "Upgrade"}
              </Button>
            </Card>
          </Col>
        ))}
      </Row>

      <Card title="API Keys" bordered={false} extra={<Button icon={<PlusOutlined />} size="small">New Key</Button>}>
        <Table columns={apiCols} dataSource={apiKeys} pagination={false} size="small" />
      </Card>
    </div>
  );
}

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("profile");

  const tabItems = [
    { key: "profile", label: <Space><UserOutlined />Profile</Space>, children: <ProfileTab /> },
    { key: "notifications", label: <Space><BellOutlined />Notifications</Space>, children: <NotificationsTab /> },
    { key: "security", label: <Space><LockOutlined />Security</Space>, children: <SecurityTab /> },
    { key: "team", label: <Space><TeamOutlined />Team & Access</Space>, children: <div><Text type="secondary">Team management settings coming soon.</Text></div> },
    { key: "billing", label: <Space><CreditCardOutlined />Billing</Space>, children: <BillingTab /> },
  ];

  return (
    <div style={{ padding: 24 }}>
      <div style={{ marginBottom: 24 }}>
        <Title level={3} style={{ margin: 0 }}>Settings</Title>
        <Text type="secondary">Manage your account and workspace preferences</Text>
      </div>

      <Card bordered={false} style={{ borderRadius: 12 }}>
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={tabItems}
          tabPosition="left"
          style={{ minHeight: 400 }}
        />
      </Card>
    </div>
  );
}
