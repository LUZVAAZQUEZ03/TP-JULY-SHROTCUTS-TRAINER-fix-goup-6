import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Windows Shortcuts · Shortcuts Trainer",
  description:
    "Learn Windows keyboard shortcuts visually: virtual desktops, lock, screenshots, and task manager.",
};

export default function WindowsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
