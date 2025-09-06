import { useParams } from "react-router-dom";
import BottomComponent from "../components/BottomComponent";
import ChatComponent from "../components/ChatComponent";
import HeaderComponent from "../components/HeaderComponent";
import MainPageLayout from "./MainPage";
import { useChatViewModelContext } from "../provider/context/ChatContext";
import { useEffect } from "react";
import { useChatMessagesBySession } from "../hooks/ChatQueries";
import type { Conversation } from "../viewmodel/ChatQueryState";
const ChatPage = () => {
  const { id } = useParams();
  const viewModel = useChatViewModelContext();
  const { chatMessageData } = useChatMessagesBySession(parseInt(id || "0"));

  useEffect(() => {
    viewModel.getChatError().subscribe((err) => {
      console.log(`Error fetching chat messages: ${err}`);
    });
  }, [viewModel]);

  useEffect(() => {
    if (id) {
      viewModel.clearChatConversation();
      viewModel.setLoading(false);
      if (chatMessageData) {
        const messages = chatMessageData.chatSessionById.messages as [];
        viewModel.setChatConversion(
          messages.map((msg) => msg["message"]) as Conversation[]
        );
      }
    }
  }, [chatMessageData, id, viewModel]);

  return (
    <MainPageLayout>
      <HeaderComponent />
      <ChatComponent />
      <BottomComponent />
    </MainPageLayout>
  );
};

export default ChatPage;
