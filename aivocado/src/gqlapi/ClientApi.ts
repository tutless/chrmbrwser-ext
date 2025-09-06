import { ApolloClient,ApolloLink,createHttpLink, InMemoryCache } from '@apollo/client';
import { fromPromise } from '@apollo/client/link/utils';
// import LoggedUserDto from '../dto/LoggedUser';
import LoggedUser from '../pages/LoggedUser';


interface LoggedUser {
    email: string;
    name: string;
    picture: string;
    token: string;
}



// const remoteUri = 'http://100.81.170.46:8001/graphql';
const localUri = 'http://localhost:8000/graphql'

const httpLink = createHttpLink({
    uri: localUri,
    // credentials: 'include'
})




const getFromStorage = <T>(keys: string[]): Promise<T> => {
    return new Promise((resolve) => {
        chrome.storage.local.get(keys, (res) => {
            resolve(res as T);
        })
    })
}



const authLink = new ApolloLink((operation,forward) => {
  
        return fromPromise(getFromStorage<{ loggedUser?: LoggedUser | null }>(['loggedUser'])).flatMap((result) => {
            const token = result.loggedUser?.token ?? "";
        
            operation.setContext(({headers={}}) => ({
               headers: {
                   ...headers,
                   authorization: token ? `Bearer ${token}` : "",
               }
            }))
            console.log('Auth Header:', operation.getContext().headers);
            return forward(operation);
        });

})


const gqLink  = authLink.concat(httpLink);

export const Apolloclient = new ApolloClient(
    {
        link: gqLink,
        cache: new InMemoryCache(),
        
    }
)


