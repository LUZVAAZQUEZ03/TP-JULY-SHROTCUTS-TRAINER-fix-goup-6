import type { Metadata } from "next";
import { TrainerHome } from "@/features/training/components/TrainerHome";

export const metadata: Metadata = {
  title: "Shortcuts Trainer · Learn Keyboard Shortcuts",
};

export default function Home() {
  return <TrainerHome />;
}
