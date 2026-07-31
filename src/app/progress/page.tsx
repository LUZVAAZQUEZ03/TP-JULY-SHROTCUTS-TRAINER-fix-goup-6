import type { Metadata } from "next";
import { ProgressPage } from "@/features/progress/components/ProgressPage";

export const metadata: Metadata = {
  title: "Your Progress · Shortcuts Trainer",
  description:
    "Check your accuracy, best streaks, and mastered shortcuts for each tool you practice.",
};

export default function ProgressRoute() {
  return <ProgressPage />;
}