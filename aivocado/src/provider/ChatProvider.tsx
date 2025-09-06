import { useEffect, useMemo, useState } from "react";
import {
  ChatQueryState,
  type ChatSessionQuery,
  type Conversation,
  type User,
} from "../viewmodel/ChatQueryState";
import { ChatContext } from "./context/ChatContext";
import { useQuery } from "@apollo/client";
import { v4 as uuidv4 } from "uuid";
import { getAllChatSession, legalQuery } from "../gqlapi/ClientQueryDocument";
import { useChatSessionList, useUserProfile } from "../hooks/ChatQueries";

interface ChildrenType {
  children: React.ReactNode;
}

export const ChatProvider: React.FC<ChildrenType> = ({ children }) => {
  const chatQueryState = useMemo(() => new ChatQueryState(), []);
  const [queryState, setQueryState] = useState("");
  const [gqlDoc, setGqlDoc] = useState(legalQuery);
  const [sessId, setSessId] = useState<string | null>(null);

  const { loading, error, data } = useQuery(gqlDoc, {
    variables: { query: queryState },
  });

  const { userProfileError, userProfileData } = useUserProfile();

  const { sessListData, sessListLoad } = useChatSessionList({
    gqlDoc: getAllChatSession,
  });

  const sessionId = useMemo(() => uuidv4(), []);

  useEffect(() => {
    if (userProfileError) {
      console.log(
        `Error from provider fetching user profile: ${userProfileError.message}`
      );
    } else if (userProfileData) {
      console.log(
        `User profile fetched successfully from provider: ${JSON.stringify(
          userProfileData
        )}`
      );
    }

    chrome.runtime.sendMessage(
      { action: "getLoggedUserProfile" },
      (response) => {
        if (response.userProfile) {
          chatQueryState.setLoggedUser({
            email: response.userProfile?.email || "",
            firstName: response.userProfile?.firstName || "",
            lastName: response.userProfile?.lastName || "",
            picture: response.userProfile?.picture || "",
            token: response.userProfile?.token || "",
          } as User);
        }
      }
    );
  }, [chatQueryState, userProfileData, userProfileError]);

  useEffect(() => {
    if (sessListData) {
      const sessList = sessListData.chatSessions as ChatSessionQuery[];
      chatQueryState.setChatSessionQueryList(sessList);
    }

    chatQueryState.setChatSessionQueryListLoad(sessListLoad);
  }, [chatQueryState, sessListData, sessListLoad]);

  useEffect(() => {
    chatQueryState.setSessionId(sessionId);
  }, [chatQueryState, sessionId]);

  useEffect(() => {
    const sessionIdStream = chatQueryState
      .getSessionId()
      .subscribe((seesId) => setSessId(seesId));
    return () => {
      sessionIdStream.unsubscribe();
    };
  }, [chatQueryState]);

  useEffect(() => {
    const gqlStream = chatQueryState
      .getGqlDocs()
      .subscribe((doc) => setGqlDoc(doc));
    return () => {
      gqlStream.unsubscribe();
    };
  }, [chatQueryState]);

  useEffect(() => {
    const ChatState = chatQueryState.getQuery().subscribe((query) => {
      setQueryState(query || "");
    });
    return () => {
      ChatState.unsubscribe();
    };
  }, [queryState, chatQueryState]);

  useEffect(() => {
    chatQueryState.setLoading(true);
  }, [loading, chatQueryState]);

  useEffect(() => {
    if (error) {
      chatQueryState.setError(error.message);
    } else {
      chatQueryState.setError(null);
    }
  }, [error, chatQueryState]);

  useEffect(() => {
    if (data) {
      chatQueryState.setError(null);
      chatQueryState.setLoading(false);
      chatQueryState.setChatState(data.doChat.answer);
      if (queryState != "") {
        chatQueryState.setChatConversion({
          sessionid: sessId,
          humanMessage: queryState,
          aiResponse: data.doChat.answer,
        } as Conversation);
      }
      chatQueryState.setQuery(null);
    }
  }, [data, queryState, chatQueryState, sessId]);
  return (
    <ChatContext.Provider value={chatQueryState}>
      {children}
    </ChatContext.Provider>
  );
};
