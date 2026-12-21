export type MessageRole = "user" | "assistant";

export type FeedbackValue = "up" | "down" | null;

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
  feedback?: FeedbackValue;
  followUpSuggestions?: string[];
  isStreaming?: boolean;
}

export type DateGroup = "Today" | "Yesterday" | "Previous 7 Days" | "Older";

export interface Conversation {
  id: string;
  title: string;
  dateGroup: DateGroup;
  updatedAt: string;
  programmeTag?: string;
  messages: ChatMessage[];
}

export interface SuggestedPrompt {
  id: string;
  title: string;
  description: string;
  promptText: string;
  category: "programmes" | "details" | "career" | "admissions" | "counselling";
}

export interface StreamResponseCallbacks {
  onChunk: (accumulatedText: string) => void;
  onComplete: (fullText: string, followUpSuggestions: string[]) => void;
  onError?: (error: Error) => void;
}
