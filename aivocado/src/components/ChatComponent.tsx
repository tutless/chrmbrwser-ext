import { useEffect, useState } from "react";
import { useChatViewModelContext } from "../provider/context/ChatContext";
import WelcomeWidget from "./widgets/WelcomeWidget";
import LoadingWidget from "./widgets/LoadingWidget";
import HmessageWidget from "./widgets/HmessageWidget";
import type { Conversation } from "../viewmodel/ChatQueryState";
import ChatWidget from "./widgets/ChatWidget";
import ScrollToBottom from "react-scroll-to-bottom";
import { useChatMessageMutation, useChatMutation } from "../hooks/ChatMutation";
import {
  createChatMessageDoc,
  createChatSessionDoc,
} from "../gqlapi/ClientQueryDocument";
import { concatMap, mergeMap, skip, startWith } from "rxjs";
import NewDialogComponent from "./NewDialogComponent";
import AuthDialogComponent from "./AuthDialogComponent";

const ChatComponent = () => {
  const viewModel = useChatViewModelContext();
  const [loading, setLoading] = useState(true);
  const [chatQuery, setChatQuery] = useState<string | null>(null);
  const [datas, setDatas] = useState("");
  const [chats, setChats] = useState<Conversation[]>(
    viewModel.getChatConversationValue()
  );
  const [insertedSession, setInsertedSession] = useState("");
  const [insertedSessionId, setInsertedSessionId] = useState(0);

  const { mutationCallback } = useChatMutation(createChatSessionDoc);
  const { chtMsgMutationCallback } =
    useChatMessageMutation(createChatMessageDoc);

  useEffect(() => {
    const chatQueryStream = viewModel.getQuery().subscribe((query) => {
      setChatQuery(query);
    });
    const loadingStream = viewModel
      .isLoading()
      .subscribe((isloading) => setLoading(isloading));
    const dataResponse = viewModel
      .getState()
      .subscribe((response) => setDatas(response));

    const chatMessages = viewModel
      .getChatConversion()
      .subscribe((chat) => setChats(chat));
    return () => {
      loadingStream.unsubscribe();
      dataResponse.unsubscribe();
      chatQueryStream.unsubscribe();
      chatMessages.unsubscribe();
    };
  }, [viewModel, chats]);

  useEffect(() => {
    const messageSession = viewModel
      .getSessionId()
      .pipe(
        mergeMap((sessId) =>
          viewModel.getState().pipe(
            skip(1),
            startWith(null),
            concatMap(async (chatState) => {
              try {
                if (
                  chatQuery != "" &&
                  chatQuery !== null &&
                  insertedSession != sessId
                ) {
                  const { data } = await mutationCallback({
                    variables: {
                      chatsessionInput: {
                        gen_sess_id: sessId,
                        title: chatQuery,
                      },
                    },
                  });
                  if (data) {
                    setInsertedSession(
                      data.createChatSession.generated_session
                    );
                    setInsertedSessionId(
                      parseInt(String(data.createChatSession.id))
                    );
                  }
                }
              } catch (mutationError) {
                console.log(mutationError);
              }
              return chatState;
            }),
            concatMap(async (messageResponse) => {
              if (
                chatQuery != "" &&
                chatQuery !== null &&
                messageResponse !== null
              ) {
                const { data } = await chtMsgMutationCallback({
                  variables: {
                    chatMessageInput: {
                      chatSessionId: insertedSessionId,
                      chat_message: {
                        sessionid: sessId,
                        humanMessage: chatQuery,
                        aiResponse: messageResponse,
                      },
                    },
                  },
                });
                return data;
              } else {
                return null;
              }
            })
          )
        )
      )
      .subscribe((result) => console.log(result));
    return () => messageSession.unsubscribe();
  }, [
    chatQuery,
    chtMsgMutationCallback,
    insertedSession,
    insertedSessionId,
    mutationCallback,
    viewModel,
  ]);

  return (
    <ScrollToBottom className="absolute top-12 left-0 right-0  w-full h-96 p-1 text-xs mb-20  rounded-lg flex flex-col overflow-y-auto">
      <ChatWidget chat={chats} />
      {!loading && chatQuery === null && chats.length === 0 && (
        <WelcomeWidget data={datas} />
      )}
      {loading && chatQuery === null && chats.length == 0 && <LoadingWidget />}
      {loading && chatQuery && <HmessageWidget data={chatQuery} />}
      <NewDialogComponent />
      <AuthDialogComponent />
    </ScrollToBottom>
  );
};

export default ChatComponent;
