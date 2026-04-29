"use client";

import { ConfigProvider, theme } from "antd";
import type { ReactNode } from "react";

export function AntdProvider({ children }: { children: ReactNode }) {
  return (
    <ConfigProvider
      theme={{
        algorithm: theme.defaultAlgorithm,
        token: {
          colorPrimary: "#6366f1",
          colorLink: "#6366f1",
          borderRadius: 8,
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
        },
        components: {
          Layout: {
            siderBg: "#0f172a",
            triggerBg: "#1e293b",
          },
          Menu: {
            darkItemBg: "#0f172a",
            darkSubMenuItemBg: "#1e293b",
            darkItemSelectedBg: "#4f46e5",
          },
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
}
