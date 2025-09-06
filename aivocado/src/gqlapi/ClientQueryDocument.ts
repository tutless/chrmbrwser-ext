import { gql } from '@apollo/client';


export const getAllChatSession = gql `
  query GetAllChatSession{
    chatSessions{
      id
      generated_session
      title
    }
  }
`

export const chatQuery = gql `
  query ChatQuery($input: String!) {
    chat(input: $input) {
      id
      content
      user {
        id
        name
      }
    }
  }
`;
export const legalQuery = gql `
  query legalQuery($query: String!) {
    doChat(query: $query) {
     answer
    }
  }
`;

export const createChatSessionDoc = gql `
  mutation CreateChatSession($chatsessionInput: ChatSessionInput!){
    createChatSession(chatsessionInput:$chatsessionInput){
      id
      title
      generated_session
    }
  }
`
export const createChatMessageDoc = gql `
  mutation CreateChatMessage($chatMessageInput:ChatMessagesInput!){
    createChatMessage(chatMessageInput:$chatMessageInput){
      id
      sessId
      message
    }
  }
`

export const getChatMessagesBySessionDoc = gql `
  query GetChatMessagesBySession($sessionId: Int!) {
     chatSessionById(sessionId: $sessionId) {
      id
      generated_session
      messages{
        message
      }
    }
  }
`

export const getProfile = gql `
  query GetProfile {
    profile {
      response
    }
  }
`