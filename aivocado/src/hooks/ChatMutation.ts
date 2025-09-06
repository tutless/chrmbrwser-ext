import { useMutation, type DocumentNode } from '@apollo/client';


export interface  ChatSessionMutate{
    gen_sess_id?:string,
    title?:string,
   
}
export const useChatMutation = (document:DocumentNode) =>  {
   
    const [createChatSession,{data,loading,error}] = useMutation(document);

    return{
        "mutationdata":data,
        "mutationLoading":loading,
        "mutationError":error,
        "mutationCallback": createChatSession
    }

}

export const useChatMessageMutation = (document:DocumentNode) => {
    const [createChatMessage] = useMutation(document)

    return {
     
        "chtMsgMutationCallback": createChatMessage
    }
}