import { useQuery, type DocumentNode } from '@apollo/client'
import { getChatMessagesBySessionDoc, getProfile } from '../gqlapi/ClientQueryDocument'


export const useChatSessionList = (props:{gqlDoc:DocumentNode}) => {
    const {gqlDoc} = props
    const {loading,error,data}  = useQuery(gqlDoc)
    return {
        "sessListLoad": loading,
        "sessListError":error,
        "sessListData":data
    }
   
}

export const useChatMessagesBySession = (id:number) => {
    
    const {loading,error,data} = useQuery(getChatMessagesBySessionDoc, {
        variables: {
            "sessionId": id
        }
    })
    return {
        "chatMessageLoad": loading,
        "chatMessageError": error,
        "chatMessageData": data
    }
}

export const useUserProfile = () => {
    const {loading,error,data} = useQuery(getProfile)
    return {
        "userProfileLoad": loading,
        "userProfileError": error,
        "userProfileData": data
    }
}