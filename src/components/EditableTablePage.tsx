"use client";

import { useState, useCallback } from "react";
import {
  Table,
  Input,
  Select,
  Button,
  Space,
  Tag,
  Avatar,
  Typography,
  Card,
  Form,
  Tooltip,
} from "antd";
import type { TableColumnsType } from "antd";
import {
  EditOutlined,
  SaveOutlined,
  CloseOutlined,
  SearchOutlined,
  FilterOutlined,
  PlusOutlined,
} from "@ant-design/icons";

const { Title, Text } = Typography;

const DEPARTMENTS = ["Engineering", "Design", "Product", "Marketing", "Sales", "Operations"];
const ROLES = ["Engineer", "Senior Engineer", "Lead", "Manager", "Director", "Designer", "Analyst"];
const STATUSES = ["Active", "On Leave", "Inactive"];

const statusColor: Record<string, string> = {
  Active: "success",
  "On Leave": "warning",
  Inactive: "error",
};

interface Employee {
  key: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: string;
  location: string;
  joined: string;
}

const initialData: Employee[] = [
  { key: "1", name: "Alice Chen",     email: "alice@taskflow.io",    role: "Lead",            department: "Engineering", status: "Active",   location: "San Francisco", joined: "Jan 2022" },
  { key: "2", name: "Bob Martinez",   email: "bob@taskflow.io",      role: "Senior Engineer", department: "Engineering", status: "Active",   location: "New York",      joined: "Mar 2021" },
  { key: "3", name: "Carol Singh",    email: "carol@taskflow.io",    role: "Designer",        department: "Design",      status: "Active",   location: "Austin",        joined: "Jun 2022" },
  { key: "4", name: "Dave Park",      email: "dave@taskflow.io",     role: "Engineer",        department: "Engineering", status: "On Leave", location: "Seattle",       joined: "Sep 2022" },
  { key: "5", name: "Eve Johnson",    email: "eve@taskflow.io",      role: "Manager",         department: "Product",     status: "Active",   location: "Chicago",       joined: "Feb 2020" },
  { key: "6", name: "Frank Lee",      email: "frank@taskflow.io",    role: "Analyst",         department: "Marketing",   status: "Active",   location: "Boston",        joined: "Nov 2021" },
  { key: "7", name: "Grace Kim",      email: "grace@taskflow.io",    role: "Director",        department: "Sales",       status: "Active",   location: "Miami",         joined: "Apr 2019" },
  { key: "8", name: "Henry Brown",    email: "henry@taskflow.io",    role: "Engineer",        department: "Operations",  status: "Inactive", location: "Denver",        joined: "Jul 2023" },
  { key: "9", name: "Iris Wang",      email: "iris@taskflow.io",     role: "Senior Engineer", department: "Engineering", status: "Active",   location: "Portland",      joined: "Aug 2021" },
  { key: "10", name: "Jack Taylor",   email: "jack@taskflow.io",     role: "Designer",        department: "Design",      status: "Active",   location: "Los Angeles",   joined: "Jan 2023" },
];

function EditableCell({
  editing,
  dataIndex,
  inputType,
  children,
  ...rest
}: {
  editing: boolean;
  dataIndex: string;
  inputType: "text" | "select";
  children: React.ReactNode;
  [key: string]: unknown;
}) {
  const input =
    inputType === "select" ? (
      <Form.Item name={dataIndex} style={{ margin: 0 }}>
        <Select
          size="small"
          style={{ minWidth: 120 }}
          options={
            dataIndex === "department"
              ? DEPARTMENTS.map((d) => ({ value: d, label: d }))
              : dataIndex === "role"
              ? ROLES.map((r) => ({ value: r, label: r }))
              : STATUSES.map((s) => ({ value: s, label: s }))
          }
        />
      </Form.Item>
    ) : (
      <Form.Item name={dataIndex} style={{ margin: 0 }}>
        <Input size="small" />
      </Form.Item>
    );

  return <td {...rest}>{editing ? input : children}</td>;
}

export default function EditableTablePage() {
  const [data, setData] = useState<Employee[]>(initialData);
  const [editMode, setEditMode] = useState(false);
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [deptFilter, setDeptFilter] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string | null>(null);
  const [form] = Form.useForm();

  const isEditing = (record: Employee) => record.key === editingKey;

  const startEdit = useCallback((record: Employee) => {
    form.setFieldsValue(record);
    setEditingKey(record.key);
  }, [form]);

  const cancelEdit = useCallback(() => {
    setEditingKey(null);
  }, []);

  const saveEdit = useCallback(async (key: string) => {
    const row = await form.validateFields();
    setData((prev) => prev.map((d) => (d.key === key ? { ...d, ...row } : d)));
    setEditingKey(null);
  }, [form]);

  const toggleEditMode = useCallback(() => {
    if (editMode) {
      setEditingKey(null);
    }
    setEditMode((v) => !v);
  }, [editMode]);

  const filtered = data.filter((r) => {
    const matchSearch =
      r.name.toLowerCase().includes(search.toLowerCase()) ||
      r.email.toLowerCase().includes(search.toLowerCase());
    const matchDept = !deptFilter || r.department === deptFilter;
    const matchStatus = !statusFilter || r.status === statusFilter;
    return matchSearch && matchDept && matchStatus;
  });

  const columns: TableColumnsType<Employee> = [
    {
      title: "Name",
      dataIndex: "name",
      key: "name",
      sorter: (a: Employee, b: Employee) => a.name.localeCompare(b.name),
      render: (text: string) => (
        <Space>
          <Avatar size={28} style={{ background: "#6366f1", fontSize: 11 }}>
            {text.split(" ").map((n) => n[0]).join("").slice(0, 2)}
          </Avatar>
          <Text strong style={{ fontSize: 13 }}>{text}</Text>
        </Space>
      ),
      onCell: (record: Employee) => ({ editing: isEditing(record), dataIndex: "name", inputType: "text" } as React.HTMLAttributes<HTMLElement>),
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      render: (text: string) => <Text style={{ fontSize: 13, color: "#64748b" }}>{text}</Text>,
      onCell: (record: Employee) => ({ editing: isEditing(record), dataIndex: "email", inputType: "text" } as React.HTMLAttributes<HTMLElement>),
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
      sorter: (a: Employee, b: Employee) => a.role.localeCompare(b.role),
      render: (text: string) => <Text style={{ fontSize: 13 }}>{text}</Text>,
      onCell: (record: Employee) => ({ editing: isEditing(record), dataIndex: "role", inputType: "select" } as React.HTMLAttributes<HTMLElement>),
    },
    {
      title: "Department",
      dataIndex: "department",
      key: "department",
      sorter: (a: Employee, b: Employee) => a.department.localeCompare(b.department),
      render: (text: string) => <Tag color="blue" style={{ borderRadius: 6 }}>{text}</Tag>,
      onCell: (record: Employee) => ({ editing: isEditing(record), dataIndex: "department", inputType: "select" } as React.HTMLAttributes<HTMLElement>),
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (text: string) => <Tag color={statusColor[text]} style={{ borderRadius: 6 }}>{text}</Tag>,
      onCell: (record: Employee) => ({ editing: isEditing(record), dataIndex: "status", inputType: "select" } as React.HTMLAttributes<HTMLElement>),
    },
    {
      title: "Location",
      dataIndex: "location",
      key: "location",
      render: (text: string) => <Text style={{ fontSize: 13, color: "#64748b" }}>{text}</Text>,
      onCell: (record: Employee) => ({ editing: isEditing(record), dataIndex: "location", inputType: "text" } as React.HTMLAttributes<HTMLElement>),
    },
    {
      title: "Joined",
      dataIndex: "joined",
      key: "joined",
      render: (text: string) => <Text style={{ fontSize: 13, color: "#94a3b8" }}>{text}</Text>,
      onCell: (record: Employee) => ({ editing: isEditing(record), dataIndex: "joined", inputType: "text" } as React.HTMLAttributes<HTMLElement>),
    },
    ...(editMode
      ? [
          {
            title: "",
            key: "actions",
            width: 100,
            render: (_: unknown, record: Employee) =>
              isEditing(record) ? (
                <Space size={4}>
                  <Tooltip title="Save">
                    <Button
                      type="primary"
                      size="small"
                      icon={<SaveOutlined />}
                      onClick={() => saveEdit(record.key)}
                    />
                  </Tooltip>
                  <Tooltip title="Cancel">
                    <Button
                      size="small"
                      icon={<CloseOutlined />}
                      onClick={cancelEdit}
                    />
                  </Tooltip>
                </Space>
              ) : (
                <Tooltip title="Edit row">
                  <Button
                    size="small"
                    icon={<EditOutlined />}
                    onClick={() => startEdit(record)}
                    disabled={!!editingKey && editingKey !== record.key}
                  />
                </Tooltip>
              ),
          },
        ]
      : []),
  ];

  return (
    <div style={{ padding: 24 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
        <div>
          <Title level={4} style={{ margin: 0 }}>Team Directory</Title>
          <Text type="secondary" style={{ fontSize: 13 }}>
            {filtered.length} member{filtered.length !== 1 ? "s" : ""}
          </Text>
        </div>
        <Space>
          <Button icon={<PlusOutlined />} type="primary">Add Member</Button>
          <Button
            icon={editMode ? <CloseOutlined /> : <EditOutlined />}
            onClick={toggleEditMode}
            type={editMode ? "default" : "default"}
            style={editMode ? { borderColor: "#f59e0b", color: "#f59e0b" } : {}}
          >
            {editMode ? "Exit Edit Mode" : "Edit"}
          </Button>
          {editMode && editingKey && (
            <Button
              icon={<SaveOutlined />}
              type="primary"
              onClick={() => saveEdit(editingKey)}
            >
              Save
            </Button>
          )}
        </Space>
      </div>

      <Card
        style={{ border: "none" }}
        styles={{ body: { padding: 0 } }}
      >
        <div style={{ padding: "16px 16px 0", display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Input
            placeholder="Search by name or email..."
            prefix={<SearchOutlined style={{ color: "#94a3b8" }} />}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ width: 260 }}
            allowClear
          />
          <Select
            placeholder="All Departments"
            allowClear
            value={deptFilter ?? undefined}
            onChange={(v) => setDeptFilter(v ?? null)}
            options={DEPARTMENTS.map((d) => ({ value: d, label: d }))}
            style={{ width: 170 }}
            suffixIcon={<FilterOutlined />}
          />
          <Select
            placeholder="All Statuses"
            allowClear
            value={statusFilter ?? undefined}
            onChange={(v) => setStatusFilter(v ?? null)}
            options={STATUSES.map((s) => ({ value: s, label: s }))}
            style={{ width: 140 }}
          />
        </div>

        {editMode && (
          <div style={{ padding: "8px 16px 0" }}>
            <Text type="secondary" style={{ fontSize: 12 }}>
              <EditOutlined style={{ marginRight: 4, color: "#f59e0b" }} />
              Edit mode active — click the edit icon on any row to make changes
            </Text>
          </div>
        )}

        <Form form={form} component={false}>
          <Table
            components={{ body: { cell: EditableCell } }}
            dataSource={filtered}
            columns={columns}
            rowKey="key"
            pagination={{ pageSize: 8, showSizeChanger: true, pageSizeOptions: ["8", "16", "32"] }}
            style={{ marginTop: 12 }}
            size="middle"
            scroll={{ x: 900 }}
            rowClassName={(record) =>
              record.key === editingKey ? "ant-table-row-selected" : ""
            }
          />
        </Form>
      </Card>
    </div>
  );
}
