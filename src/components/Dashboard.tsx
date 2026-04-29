"use client";

import {
  Row,
  Col,
  Card,
  Statistic,
  Table,
  Tag,
  Avatar,
  Progress,
  Typography,
  Button,
  Space,
  List,
  Timeline,
  Badge,
} from "antd";
import {
  ProjectOutlined,
  CheckCircleOutlined,
  ClockCircleOutlined,
  TeamOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  PlusOutlined,
  CalendarOutlined,
} from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";

const { Title, Text, Paragraph } = Typography;

const stats = [
  {
    title: "Total Projects",
    value: 24,
    change: 12,
    up: true,
    icon: <ProjectOutlined />,
    color: "#6366f1",
    bg: "#eef2ff",
  },
  {
    title: "Tasks Completed",
    value: 348,
    change: 8,
    up: true,
    icon: <CheckCircleOutlined />,
    color: "#10b981",
    bg: "#ecfdf5",
  },
  {
    title: "Hours Logged",
    value: 1284,
    change: 3,
    up: false,
    icon: <ClockCircleOutlined />,
    color: "#f59e0b",
    bg: "#fffbeb",
  },
  {
    title: "Team Members",
    value: 18,
    change: 2,
    up: true,
    icon: <TeamOutlined />,
    color: "#3b82f6",
    bg: "#eff6ff",
  },
];

interface Project {
  key: string;
  name: string;
  status: string;
  priority: string;
  progress: number;
  due: string;
  team: string[];
}

const projectColumns: ColumnsType<Project> = [
  {
    title: "Project",
    dataIndex: "name",
    key: "name",
    render: (name) => <Text strong>{name}</Text>,
  },
  {
    title: "Status",
    dataIndex: "status",
    key: "status",
    render: (s) => {
      const map: Record<string, string> = {
        "On Track": "success",
        "At Risk": "warning",
        "Delayed": "error",
        "Completed": "default",
      };
      return <Badge status={map[s] as "success" | "warning" | "error" | "default"} text={s} />;
    },
  },
  {
    title: "Priority",
    dataIndex: "priority",
    key: "priority",
    render: (p) => {
      const colors: Record<string, string> = {
        High: "red",
        Medium: "orange",
        Low: "blue",
      };
      return <Tag color={colors[p]}>{p}</Tag>;
    },
  },
  {
    title: "Progress",
    dataIndex: "progress",
    key: "progress",
    render: (v) => <Progress percent={v} size="small" style={{ minWidth: 100 }} />,
  },
  {
    title: "Due Date",
    dataIndex: "due",
    key: "due",
    render: (d) => (
      <Space>
        <CalendarOutlined style={{ color: "#94a3b8" }} />
        <Text type="secondary">{d}</Text>
      </Space>
    ),
  },
  {
    title: "Team",
    dataIndex: "team",
    key: "team",
    render: (members: string[]) => (
      <Avatar.Group max={{ count: 3, style: { background: "#6366f1" } }}>
        {members.map((m) => (
          <Avatar key={m} style={{ background: "#" + (parseInt(m, 36) % 0xffffff).toString(16).padStart(6, "0") }}>
            {m[0]}
          </Avatar>
        ))}
      </Avatar.Group>
    ),
  },
];

const projects: Project[] = [
  { key: "1", name: "Website Redesign", status: "On Track", priority: "High", progress: 72, due: "May 15", team: ["Alice", "Bob", "Carol"] },
  { key: "2", name: "Mobile App v2", status: "At Risk", priority: "High", progress: 45, due: "May 28", team: ["Dave", "Eve"] },
  { key: "3", name: "API Integration", status: "On Track", priority: "Medium", progress: 88, due: "Apr 30", team: ["Frank", "Grace", "Henry"] },
  { key: "4", name: "Data Pipeline", status: "Delayed", priority: "Medium", progress: 31, due: "Jun 10", team: ["Iris"] },
  { key: "5", name: "Dashboard Analytics", status: "Completed", priority: "Low", progress: 100, due: "Apr 20", team: ["Jack", "Kim"] },
];

const recentActivity = [
  { color: "#6366f1", children: <><Text strong>Alice</Text> <Text type="secondary">completed task</Text> <Text strong>"Design homepage hero"</Text> <Text type="secondary">· 2h ago</Text></> },
  { color: "#10b981", children: <><Text strong>Bob</Text> <Text type="secondary">created project</Text> <Text strong>"Mobile App v2.1"</Text> <Text type="secondary">· 4h ago</Text></> },
  { color: "#f59e0b", children: <><Text strong>Carol</Text> <Text type="secondary">commented on</Text> <Text strong>"API rate limiting"</Text> <Text type="secondary">· 6h ago</Text></> },
  { color: "#3b82f6", children: <><Text strong>Dave</Text> <Text type="secondary">moved task to</Text> <Text strong>In Review</Text> <Text type="secondary">· 8h ago</Text></> },
  { color: "#ef4444", children: <><Text strong>Eve</Text> <Text type="secondary">flagged</Text> <Text strong>"Data Pipeline"</Text> <Text type="secondary">as At Risk · 1d ago</Text></> },
];

const upcomingTasks = [
  { title: "Review PR #142", tag: "Dev", color: "blue", due: "Today" },
  { title: "Design system audit", tag: "Design", color: "purple", due: "Tomorrow" },
  { title: "Q2 planning meeting", tag: "Meeting", color: "green", due: "Apr 29" },
  { title: "Finalize API docs", tag: "Dev", color: "blue", due: "Apr 30" },
];

export default function Dashboard() {
  return (
    <div style={{ padding: 24 }}>
      <div style={{ marginBottom: 24, display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <Title level={3} style={{ margin: 0 }}>Good morning, Adit 👋</Title>
          <Text type="secondary">Here&apos;s what&apos;s happening with your projects today.</Text>
        </div>
        <Button type="primary" icon={<PlusOutlined />} size="large">
          New Project
        </Button>
      </div>

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        {stats.map((s) => (
          <Col xs={24} sm={12} lg={6} key={s.title}>
            <Card bordered={false} style={{ borderRadius: 12 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <Statistic
                  title={<Text type="secondary" style={{ fontSize: 13 }}>{s.title}</Text>}
                  value={s.value}
                  valueStyle={{ fontSize: 28, fontWeight: 700 }}
                />
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 10,
                    background: s.bg,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                    color: s.color,
                  }}
                >
                  {s.icon}
                </div>
              </div>
              <div style={{ marginTop: 8 }}>
                <Text style={{ color: s.up ? "#10b981" : "#ef4444", fontSize: 12 }}>
                  {s.up ? <ArrowUpOutlined /> : <ArrowDownOutlined />} {s.change}% vs last month
                </Text>
              </div>
            </Card>
          </Col>
        ))}
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} xl={16}>
          <Card
            title={<Text strong>Active Projects</Text>}
            extra={<Button type="link" size="small">View all</Button>}
            bordered={false}
            style={{ borderRadius: 12 }}
          >
            <Table
              columns={projectColumns}
              dataSource={projects}
              pagination={false}
              size="middle"
              scroll={{ x: 600 }}
            />
          </Card>
        </Col>

        <Col xs={24} xl={8}>
          <Row gutter={[0, 16]}>
            <Col span={24}>
              <Card
                title={<Text strong>Upcoming Tasks</Text>}
                bordered={false}
                style={{ borderRadius: 12 }}
              >
                <List
                  dataSource={upcomingTasks}
                  renderItem={(item) => (
                    <List.Item
                      style={{ padding: "10px 0" }}
                      extra={<Text type="secondary" style={{ fontSize: 12 }}>{item.due}</Text>}
                    >
                      <Space>
                        <Tag color={item.color} style={{ margin: 0 }}>{item.tag}</Tag>
                        <Text style={{ fontSize: 13 }}>{item.title}</Text>
                      </Space>
                    </List.Item>
                  )}
                />
              </Card>
            </Col>
            <Col span={24}>
              <Card
                title={<Text strong>Recent Activity</Text>}
                bordered={false}
                style={{ borderRadius: 12 }}
              >
                <Timeline items={recentActivity} style={{ marginTop: 8 }} />
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>
    </div>
  );
}
