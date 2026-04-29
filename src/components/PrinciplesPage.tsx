"use client";

import {
  Typography,
  Card,
  Row,
  Col,
  Tag,
  Divider,
  Space,
  Timeline,
} from "antd";
import {
  ExperimentOutlined,
  BulbOutlined,
  AppstoreOutlined,
  RiseOutlined,
  CheckCircleOutlined,
  BorderOutlined,
  FontSizeOutlined,
  FormatPainterOutlined,
} from "@ant-design/icons";

const { Title, Text, Paragraph } = Typography;

const BRAND = "#6366f1";

const principles = [
  {
    icon: <ExperimentOutlined style={{ color: BRAND, fontSize: 22 }} />,
    name: "Natural",
    tagline: "Align with natural laws and human expectations",
    description:
      "Interactions follow real-world metaphors. Proximity groups related items. Visual hierarchy mirrors importance. Elements behave predictably — hover reveals affordances, clicks produce immediate feedback, transitions feel physical.",
    examples: [
      "Sidebar collapses like a physical drawer, preserving context",
      "Table rows highlight on hover, signaling interactivity",
      "Badges appear on the bell icon, mirroring notification trays",
      "Progress bars fill left-to-right, following reading direction",
    ],
  },
  {
    icon: <CheckCircleOutlined style={{ color: "#10b981", fontSize: 22 }} />,
    name: "Certain",
    tagline: "Reduce uncertainty through clear affordances and feedback",
    description:
      "Every action has a visible consequence. Confirmation states, loading indicators, and success/error messages eliminate ambiguity. Disabled states communicate unavailability. Tooltips surface hidden context.",
    examples: [
      "Inline edit shows Save/Cancel buttons immediately on activation",
      "Status tags (Active, On Leave, Inactive) use semantic color",
      "Menu items show icons to reinforce meaning alongside text",
      "Collapsed sidebar shows tooltips for hidden labels",
    ],
  },
  {
    icon: <BulbOutlined style={{ color: "#f59e0b", fontSize: 22 }} />,
    name: "Meaningful",
    tagline: "Every element earns its place through purpose",
    description:
      "No decorative excess. Every border, shadow, and color serves a function. Whitespace is intentional — it groups, separates, and breathes. Data ink is maximized; chart junk is eliminated.",
    examples: [
      "Card borders removed — shadow alone distinguishes surfaces",
      "Header uses only one dividing border, not redundant shadows",
      "Stat cards show delta percentage with directional arrows",
      "Avatar groups show max 3 members + overflow count",
    ],
  },
  {
    icon: <RiseOutlined style={{ color: "#3b82f6", fontSize: 22 }} />,
    name: "Growing",
    tagline: "Design scales with complexity without breaking",
    description:
      "The system accommodates growth: more projects, more team members, longer task lists. Pagination, virtualization, and collapse patterns let the UI scale. New pages follow established patterns without custom work.",
    examples: [
      "AG Grid handles thousands of rows with pagination built-in",
      "Kanban columns flex-grow to fill available space evenly",
      "Search + filter pattern is consistent across all data pages",
      "Navigation items can grow — sidebar scrolls if needed",
    ],
  },
];

const designDecisions = [
  {
    area: "Color",
    decision: "Single primary (#6366f1 Indigo)",
    reason: "AntD principle of restraint — one brand color prevents visual noise",
  },
  {
    area: "Grid",
    decision: "8px base unit throughout",
    reason: "Consistent rhythm: 8, 16, 24, 32px spacing feels mathematical and harmonious",
  },
  {
    area: "Typography",
    decision: "System sans-serif, 3 weights only (400/600/700)",
    reason: "Avoids font loading overhead; weights alone create clear hierarchy",
  },
  {
    area: "Sidebar",
    decision: "Dark (#0f172a) collapsible, 240px/80px",
    reason: "Separation of navigation from content; dark reduces cognitive load during extended work",
  },
  {
    area: "Cards",
    decision: "Shadow sm, no borders, radius 8px",
    reason: "Elevation distinguishes surfaces without cluttering borders; 8px radius is neutral",
  },
  {
    area: "Tables",
    decision: "AG Grid with custom Mantine/AntD cell renderers",
    reason: "AG Grid handles sorting, pagination, and virtualization out of the box; custom renderers maintain design system consistency",
  },
  {
    area: "Buttons",
    decision: "Primary (filled) for main CTA, default (outline) for secondary",
    reason: "AntD's two-tier button hierarchy — filled draws the eye to the primary action",
  },
  {
    area: "Density",
    decision: "44px header rows, 52px data rows",
    reason: "Comfortable reading density — not cramped like 32px, not wasteful like 64px",
  },
];

export default function PrinciplesPage() {
  return (
    <div style={{ padding: 24 }}>
      <div style={{ marginBottom: 32 }}>
        <Title level={3} style={{ margin: 0 }}>Design Principles</Title>
        <Text type="secondary">
          This prototype follows{" "}
          <Text strong>Ant Design&apos;s four core principles</Text>
          {" "}— Natural, Certain, Meaningful, Growing — applied using the AntD component library.
        </Text>
      </div>

      {/* Principles cards */}
      <Row gutter={[16, 16]} style={{ marginBottom: 32 }}>
        {principles.map((p) => (
          <Col key={p.name} xs={24} md={12}>
            <Card
              style={{ border: "none", height: "100%" }}
              styles={{ body: { height: "100%" } }}
            >
              <Space direction="vertical" size={12} style={{ width: "100%" }}>
                <Space align="center">
                  {p.icon}
                  <div>
                    <Title level={5} style={{ margin: 0 }}>{p.name}</Title>
                    <Text type="secondary" style={{ fontSize: 12 }}>{p.tagline}</Text>
                  </div>
                </Space>
                <Paragraph style={{ marginBottom: 8, color: "#475569", fontSize: 13 }}>
                  {p.description}
                </Paragraph>
                <div>
                  {p.examples.map((ex) => (
                    <div key={ex} style={{ display: "flex", gap: 8, marginBottom: 4, alignItems: "flex-start" }}>
                      <CheckCircleOutlined style={{ color: "#10b981", fontSize: 12, marginTop: 3, flexShrink: 0 }} />
                      <Text style={{ fontSize: 12, color: "#64748b" }}>{ex}</Text>
                    </div>
                  ))}
                </div>
              </Space>
            </Card>
          </Col>
        ))}
      </Row>

      <Divider />

      {/* Design decisions table */}
      <Title level={4} style={{ marginBottom: 16 }}>Design Decisions Reference</Title>
      <Card style={{ border: "none" }} styles={{ body: { padding: 0 } }}>
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ background: "#f8fafc" }}>
                {["Area", "Decision", "Reason"].map((h) => (
                  <th key={h} style={{ padding: "12px 16px", textAlign: "left", fontSize: 12, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.04em", borderBottom: "1px solid #f0f0f0" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {designDecisions.map((d, i) => (
                <tr key={d.area} style={{ background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
                  <td style={{ padding: "12px 16px", borderBottom: "1px solid #f0f0f0" }}>
                    <Tag color="blue" style={{ borderRadius: 6 }}>{d.area}</Tag>
                  </td>
                  <td style={{ padding: "12px 16px", borderBottom: "1px solid #f0f0f0" }}>
                    <Text strong style={{ fontSize: 13 }}>{d.decision}</Text>
                  </td>
                  <td style={{ padding: "12px 16px", borderBottom: "1px solid #f0f0f0" }}>
                    <Text type="secondary" style={{ fontSize: 13 }}>{d.reason}</Text>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Divider />

      {/* Visual language */}
      <Title level={4} style={{ marginBottom: 16 }}>Visual Language</Title>
      <Row gutter={[16, 16]}>
        {[
          { icon: <FormatPainterOutlined style={{ color: BRAND }} />, title: "Color Palette", items: ["#6366f1 — Primary (Indigo)", "#0f172a — Sidebar", "#f8fafc — Content background", "#10b981 — Success", "#ef4444 — Danger", "#f59e0b — Warning"] },
          { icon: <FontSizeOutlined style={{ color: BRAND }} />, title: "Typography Scale", items: ["28px / 700 — Page titles", "20px / 600 — Card headings", "14px / 600 — Labels & section titles", "13px / 400 — Body text", "12px / 400 — Secondary text", "11px / 400 — Captions & metadata"] },
          { icon: <BorderOutlined style={{ color: BRAND }} />, title: "Spacing System (8px grid)", items: ["4px — Icon gaps, tight groupings", "8px — Inline element spacing", "12px — Component internal spacing", "16px — Card padding (compact)", "24px — Page padding, section gaps", "32px — Major section separation"] },
          { icon: <AppstoreOutlined style={{ color: BRAND }} />, title: "Component Tokens", items: ["Border radius — 8px (default)", "Card shadow — sm (4px 12px rgba 8%)", "Header height — 64px", "Sidebar — 240px / 80px collapsed", "Table row — 52px", "Header row — 44px"] },
        ].map((s) => (
          <Col key={s.title} xs={24} sm={12}>
            <Card style={{ border: "none" }}>
              <Space align="center" style={{ marginBottom: 12 }}>
                {s.icon}
                <Text strong style={{ fontSize: 14 }}>{s.title}</Text>
              </Space>
              <Timeline
                items={s.items.map((item) => ({
                  dot: <div style={{ width: 6, height: 6, borderRadius: "50%", background: BRAND, marginTop: 6 }} />,
                  children: <Text style={{ fontSize: 12, color: "#475569" }}>{item}</Text>,
                }))}
              />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
}
