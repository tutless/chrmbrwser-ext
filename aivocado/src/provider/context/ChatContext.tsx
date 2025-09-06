import { createContext, useContext } from "react";
import type { ChatQueryState } from "../../viewmodel/ChatQueryState";

export const ChatContext = createContext<ChatQueryState | null>(null);

export const useChatViewModelContext = (): ChatQueryState => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChatViewModel must be used within a ChatProvider");
  }
  return context;
};
