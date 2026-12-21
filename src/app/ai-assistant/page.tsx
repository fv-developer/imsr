import type { Metadata } from "next";
import AiChatLayout from "@/components/ai-assistant/AiChatLayout";

export const metadata: Metadata = {
  title: "AI Assistant | IMSR – Future Varsity",
  description:
    "Explore IMSR programmes, compare BBA, B.Com, B.Sc & Diploma tracks, check admission eligibility, and receive personalised education counselling.",
};

export default function AiAssistantPage() {
  return <AiChatLayout />;
}
