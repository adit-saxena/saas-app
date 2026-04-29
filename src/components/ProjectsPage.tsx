"use client";

import { useState } from "react";
import {
  Table,
  Tag,
  Button,
  Input,
  Select,
  Space,
  Avatar,
  Progress,
  Modal,
  Form,
  DatePicker,
  Typography,
  Card,
  Dropdown,
  Badge,
  Tooltip,
  Row,
  Col,
  Statistic,
} from "antd";
import {
  PlusOutlined,
  SearchOutlined,
  FilterOutlined,
  MoreOutlined,
  EditOutlined,
  DeleteOutlined,
  EyeOutlined,
  ProjectOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  ExclamationCircleOutlined,
} from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";

const { Title, Text } = Typography;

interface Project {
  key: string;
  name: string;
  description: string;
  status: string;
  priority: string;
  progress: number;
  due: string;
  team: string[];
  tasks: number;
  tasksCompleted: number;
}

const initialProjects: Project[] = [
  { key: "1", name: "Website Redesign", description: "Full redesign of the marketing site", status: "On Track", priority: "High", progress: 72, due: "2025-05-15", team: ["Alice", "Bob", "Carol"], tasks: 24, tasksCompleted: 17 },
  { key: "2", name: "Mobile App v2", description: "New features for iOS & Android", status: "At Risk", priority: "High", progress: 45, due: "2025-05-28", team: ["Dave", "Eve"], tasks: 38, tasksCompleted: 17 },
  { key: "3", name: "API Integration", description: "Third-party payment gateway integration", status: "On Track", priority: "Medium", progress: 88, due: "2025-04-30", team: ["Frank", "Grace", "Henry"], tasks: 16, tasksCompleted: 14 },
  { key: "4", name: "Data Pipeline", description: "Real-time analytics data pipeline", status: "Delayed", priority: "Medium", progress: 31, due: "2025-06-10", team: ["Iris"], tasks: 20, tasksCompleted: 6 },
  { key: "5", name: "Dashboard Analytics", description: "Reporting dashboard for business metrics", status: "Completed", priority: "Low", progress: 100, due: "2025-04-20", team: ["Jack", "Kim"], tasks: 12, tasksCompleted: 12 },
  { key: "6", name: "Auth Revamp", description: "SSO and MFA implementation", status: "On Track", priority: "High", progress: 60, due: "2025-06-01", team: ["Alice", "Frank"], tasks: 10, tasksCompleted: 6 },
];

const statusOptions = ["All", "On Track", "At Risk", "Delayed", "Completed"];
const priorityOptions = ["All", "High", "Medium", "Low"];

const statusColors: Record<string, string> = {
  "On Track": "success",
  "At Risk": "warning",
  "Delayed": "error",
  "Completed": "default",
};

const priorityColors: Record<string, string> = {
  High: "red",
  Medium: "orange",
  Low: "blue",
};

const summaryStats = [
  { title: "Total", value: 6, icon: <ProjectOutlined />, color: "#6366f1", bg: "#eef2ff" },
  { title: "On Track", value: 3, icon: <CheckCircleOutlined />, color: "#10b981", bg: "#ecfdf5" },
  { title: "At Risk", value: 1, icon: <ExclamationCircleOutlined />, color: "#f59e0b", bg: "#fffbeb" },
  { title: "Delayed", value: 1, icon: <ClockCircleOutlined />, color: "#ef4444", bg: "#fef2f2" },
];

export default function ProjectsPage() {
  const [projects, setProjects] = useState(initialProjects);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  const filtered = projects.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || p.status === statusFilter;
    const matchPriority = priorityFilter === "All" || p.priority === priorityFilter;
    return matchSearch && matchStatus && matchPriority;
  });

  const handleDelete = (key: string) => {
    Modal.confirm({
      title: "Delete Project",
      content: "Are you sure you want to delete this project?",
      okText: "Delete",
      okType: "danger",
      onOk: () => setProjects((p) => p.filter((x) => x.key !== key)),
    });
  };

  const handleCreate = () => {
    form.validateFields().then((vals) => {
      const newProject: Project = {
        key: Date.now().toString(),
        name: vals.name,
        description: vals.description || "",
        status: "On Track",
        priority: vals.priority,
        progress: 0,
        due: vals.due ? vals.due.format("YYYY-MM-DD") : "",
        team: [],
        tasks: 0,
        tasksCompleted: 0,
      };
      setProjects((p) => [newProject, ...p]);
      form.resetFields();
      setModalOpen(false);
    });
  };

  const columns: ColumnsType<Project> = [
    {
      title: "Project Name",
      dataIndex: "name",
      key: "name",
      render: (name, record) => (
        <div>
          <Text strong style={{ display: "block" }}>{name}</Text>
          <Text type="secondary" style={{ fontSize: 12 }}>{record.description}</Text>
        </div>
      ),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (s) => (
        <Badge
          status={statusColors[s] as "success" | "warning" | "error" | "default"}
          text={s}
        />
      ),
      filters: statusOptions.slice(1).map((s) => ({ text: s, value: s })),
      onFilter: (value, record) => record.status === value,
    },
    {
      title: "Priority",
      dataIndex: "priority",
      key: "priority",
      render: (p) => <Tag color={priorityColors[p]}>{p}</Tag>,
    },
    {
      title: "Progress",
      dataIndex: "progress",
      key: "progress",
      render: (v, record) => (
        <div>
          <Progress percent={v} size="small" style={{ marginBottom: 2 }} />
          <Text type="secondary" style={{ fontSize: 11 }}>
            {record.tasksCompleted}/{record.tasks} tasks
          </Text>
        </div>
      ),
      width: 160,
    },
    {
      title: "Due Date",
      dataIndex: "due",
      key: "due",
      render: (d) => <Text type="secondary">{d}</Text>,
      sorter: (a, b) => a.due.localeCompare(b.due),
    },
    {
      title: "Team",
      dataIndex: "team",
      key: "team",
      render: (members: string[]) => (
        <Avatar.Group max={{ count: 3, style: { background: "#6366f1", color: "#fff" } }}>
          {members.map((m) => (
            <Tooltip title={m} key={m}>
              <Avatar size={28} style={{ background: "#" + (parseInt(m, 36) % 0xffffff).toString(16).padStart(6, "0") }}>
                {m[0]}
              </Avatar>
            </Tooltip>
          ))}
        </Avatar.Group>
      ),
    },
    {
      title: "",
      key: "actions",
      width: 48,
      render: (_, record) => (
        <Dropdown
          menu={{
            items: [
              { key: "view", icon: <EyeOutlined />, label: "View Details" },
              { key: "edit", icon: <EditOutlined />, label: "Edit" },
              { type: "divider" },
              { key: "delete", icon: <DeleteOutlined />, label: "Delete", danger: true, onClick: () => handleDelete(record.key) },
            ],
          }}
          trigger={["click"]}
        >
          <Button type="text" icon={<MoreOutlined />} size="small" />
        </Dropdown>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <Title level={3} style={{ margin: 0 }}>Projects</Title>
          <Text type="secondary">Manage and track all your projects</Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)}>
          New Project
        </Button>
      </div>

      <Row gutter={[12, 12]} style={{ marginBottom: 24 }}>
        {summaryStats.map((s) => (
          <Col xs={12} sm={6} key={s.title}>
            <Card bordered={false} style={{ borderRadius: 10 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", color: s.color, fontSize: 16 }}>
                  {s.icon}
                </div>
                <Statistic title={<Text type="secondary" style={{ fontSize: 12 }}>{s.title}</Text>} value={s.value} valueStyle={{ fontSize: 22, fontWeight: 700 }} />
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Card bordered={false} style={{ borderRadius: 12 }}>
        <Space style={{ marginBottom: 16, flexWrap: "wrap" }}>
          <Input
            placeholder="Search projects..."
            prefix={<SearchOutlined style={{ color: "#94a3b8" }} />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: 240 }}
            allowClear
          />
          <Select
            value={statusFilter}
            onChange={setStatusFilter}
            style={{ width: 140 }}
            options={statusOptions.map((s) => ({ value: s, label: s }))}
            prefix={<FilterOutlined />}
          />
          <Select
            value={priorityFilter}
            onChange={setPriorityFilter}
            style={{ width: 140 }}
            options={priorityOptions.map((p) => ({ value: p, label: p }))}
          />
        </Space>

        <Table
          columns={columns}
          dataSource={filtered}
          pagination={{ pageSize: 10, showTotal: (t) => `${t} projects` }}
          scroll={{ x: 800 }}
        />
      </Card>

      <Modal
        title="Create New Project"
        open={modalOpen}
        onOk={handleCreate}
        onCancel={() => { setModalOpen(false); form.resetFields(); }}
        okText="Create Project"
        width={480}
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item name="name" label="Project Name" rules={[{ required: true, message: "Please enter a project name" }]}>
            <Input placeholder="e.g. Website Redesign" />
          </Form.Item>
          <Form.Item name="description" label="Description">
            <Input.TextArea rows={3} placeholder="Brief project description..." />
          </Form.Item>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item name="priority" label="Priority" rules={[{ required: true }]}>
                <Select options={[{ value: "High", label: "High" }, { value: "Medium", label: "Medium" }, { value: "Low", label: "Low" }]} placeholder="Select priority" />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="due" label="Due Date">
                <DatePicker style={{ width: "100%" }} />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </div>
  );
}
