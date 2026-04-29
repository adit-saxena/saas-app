"use client";

import { useState } from "react";
import {
  Card,
  Typography,
  Button,
  Tag,
  Space,
  Avatar,
  Segmented,
  Table,
  Modal,
  Form,
  Input,
  Select,
  Row,
  Col,
  Checkbox,
  Tooltip,
  Empty,
  Badge,
} from "antd";
import {
  PlusOutlined,
  AppstoreOutlined,
  BarsOutlined,
  ClockCircleOutlined,
} from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";

const { Title, Text } = Typography;

interface Task {
  key: string;
  title: string;
  project: string;
  assignee: string;
  priority: string;
  status: string;
  due: string;
  done: boolean;
}

const STATUSES = ["Todo", "In Progress", "In Review", "Done"];

const priorityColors: Record<string, string> = { High: "red", Medium: "orange", Low: "blue" };
const statusColors: Record<string, string> = { Todo: "default", "In Progress": "processing", "In Review": "warning", Done: "success" };

const initialTasks: Task[] = [
  { key: "1", title: "Design homepage hero section", project: "Website Redesign", assignee: "Alice", priority: "High", status: "Done", due: "Apr 24", done: true },
  { key: "2", title: "Implement auth flow with SSO", project: "Auth Revamp", assignee: "Frank", priority: "High", status: "In Progress", due: "Apr 29", done: false },
  { key: "3", title: "Set up CI/CD pipeline", project: "API Integration", assignee: "Henry", priority: "Medium", status: "Todo", due: "May 3", done: false },
  { key: "4", title: "Write unit tests for payment module", project: "Mobile App v2", assignee: "Dave", priority: "Medium", status: "In Review", due: "Apr 27", done: false },
  { key: "5", title: "Optimize database queries", project: "Data Pipeline", assignee: "Iris", priority: "High", status: "In Progress", due: "Apr 30", done: false },
  { key: "6", title: "Create onboarding email sequence", project: "Website Redesign", assignee: "Carol", priority: "Low", status: "Todo", due: "May 10", done: false },
  { key: "7", title: "Build push notification service", project: "Mobile App v2", assignee: "Eve", priority: "Medium", status: "Todo", due: "May 5", done: false },
  { key: "8", title: "Migrate legacy dashboard", project: "Dashboard Analytics", assignee: "Jack", priority: "Low", status: "Done", due: "Apr 20", done: true },
];

export default function TasksPage() {
  const [tasks, setTasks] = useState(initialTasks);
  const [view, setView] = useState<string>("Board");
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  const toggleDone = (key: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.key === key
          ? { ...t, done: !t.done, status: !t.done ? "Done" : "In Progress" }
          : t
      )
    );
  };

  const handleCreate = () => {
    form.validateFields().then((vals) => {
      const t: Task = {
        key: Date.now().toString(),
        title: vals.title,
        project: vals.project || "General",
        assignee: vals.assignee || "Unassigned",
        priority: vals.priority || "Medium",
        status: "Todo",
        due: vals.due || "—",
        done: false,
      };
      setTasks((prev) => [t, ...prev]);
      form.resetFields();
      setModalOpen(false);
    });
  };

  const tableColumns: ColumnsType<Task> = [
    {
      title: "",
      key: "done",
      width: 40,
      render: (_, r) => (
        <Checkbox checked={r.done} onChange={() => toggleDone(r.key)} />
      ),
    },
    {
      title: "Task",
      dataIndex: "title",
      render: (title, r) => (
        <Text delete={r.done} style={{ color: r.done ? "#94a3b8" : undefined }}>
          {title}
        </Text>
      ),
    },
    { title: "Project", dataIndex: "project", render: (p) => <Text type="secondary">{p}</Text> },
    {
      title: "Assignee",
      dataIndex: "assignee",
      render: (a) => (
        <Space size={6}>
          <Avatar size={22} style={{ background: "#6366f1", fontSize: 11 }}>{a[0]}</Avatar>
          <Text style={{ fontSize: 13 }}>{a}</Text>
        </Space>
      ),
    },
    {
      title: "Priority",
      dataIndex: "priority",
      render: (p) => <Tag color={priorityColors[p]}>{p}</Tag>,
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (s) => <Badge status={statusColors[s] as "default" | "processing" | "warning" | "success"} text={s} />,
    },
    {
      title: "Due",
      dataIndex: "due",
      render: (d) => (
        <Space size={4}>
          <ClockCircleOutlined style={{ color: "#94a3b8", fontSize: 12 }} />
          <Text type="secondary" style={{ fontSize: 12 }}>{d}</Text>
        </Space>
      ),
    },
  ];

  const KanbanColumn = ({ status }: { status: string }) => {
    const col = tasks.filter((t) => t.status === status);
    return (
      <div
        style={{
          flex: 1,
          minWidth: 240,
          background: "#f1f5f9",
          borderRadius: 10,
          padding: 12,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <Space size={6}>
            <Badge status={statusColors[status] as "default" | "processing" | "warning" | "success"} />
            <Text strong style={{ fontSize: 13 }}>{status}</Text>
          </Space>
          <Text type="secondary" style={{ fontSize: 12 }}>{col.length}</Text>
        </div>

        {col.length === 0 ? (
          <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={false} style={{ margin: "24px 0" }} />
        ) : (
          <Space direction="vertical" style={{ width: "100%" }} size={8}>
            {col.map((t) => (
              <Card
                key={t.key}
                size="small"
                bordered={false}
                style={{ borderRadius: 8, cursor: "pointer" }}
                styles={{ body: { padding: "10px 12px" } }}
              >
                <Text style={{ fontSize: 13, display: "block", marginBottom: 8 }}>{t.title}</Text>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <Tag color={priorityColors[t.priority]} style={{ margin: 0, fontSize: 11 }}>{t.priority}</Tag>
                  <Space size={6}>
                    <Tooltip title={t.assignee}>
                      <Avatar size={20} style={{ background: "#6366f1", fontSize: 10 }}>{t.assignee[0]}</Avatar>
                    </Tooltip>
                    <Text type="secondary" style={{ fontSize: 11 }}>{t.due}</Text>
                  </Space>
                </div>
              </Card>
            ))}
          </Space>
        )}
      </div>
    );
  };

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <Title level={3} style={{ margin: 0 }}>Tasks</Title>
          <Text type="secondary">{tasks.filter((t) => !t.done).length} tasks remaining</Text>
        </div>
        <Space>
          <Segmented
            value={view}
            onChange={(v) => setView(v as string)}
            options={[
              { value: "Board", icon: <AppstoreOutlined /> },
              { value: "List", icon: <BarsOutlined /> },
            ]}
          />
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setModalOpen(true)}>
            Add Task
          </Button>
        </Space>
      </div>

      {view === "Board" ? (
        <div style={{ display: "flex", gap: 12, overflowX: "auto", paddingBottom: 8 }}>
          {STATUSES.map((s) => (
            <KanbanColumn key={s} status={s} />
          ))}
        </div>
      ) : (
        <Card bordered={false} style={{ borderRadius: 12 }}>
          <Table
            columns={tableColumns}
            dataSource={tasks}
            pagination={{ pageSize: 10 }}
            size="middle"
            scroll={{ x: 700 }}
          />
        </Card>
      )}

      <Modal
        title="Add New Task"
        open={modalOpen}
        onOk={handleCreate}
        onCancel={() => { setModalOpen(false); form.resetFields(); }}
        okText="Add Task"
        width={480}
      >
        <Form form={form} layout="vertical" style={{ marginTop: 16 }}>
          <Form.Item name="title" label="Task Title" rules={[{ required: true }]}>
            <Input placeholder="What needs to be done?" />
          </Form.Item>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item name="project" label="Project">
                <Select
                  placeholder="Select project"
                  options={["Website Redesign", "Mobile App v2", "API Integration", "Data Pipeline", "Auth Revamp"].map((p) => ({ value: p, label: p }))}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="assignee" label="Assignee">
                <Select
                  placeholder="Assign to"
                  options={["Alice", "Bob", "Carol", "Dave", "Eve", "Frank"].map((a) => ({ value: a, label: a }))}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row gutter={12}>
            <Col span={12}>
              <Form.Item name="priority" label="Priority">
                <Select
                  placeholder="Priority"
                  options={[{ value: "High", label: "High" }, { value: "Medium", label: "Medium" }, { value: "Low", label: "Low" }]}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="due" label="Due Date">
                <Input placeholder="e.g. May 10" />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </div>
  );
}
