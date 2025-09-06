
import type { DocumentNode } from 'graphql';
import { BehaviorSubject, Observable } from 'rxjs';
import { legalQuery } from '../gqlapi/ClientQueryDocument';


export interface Conversation{
    humanMessage: string,
    aiResponse: string
}

export interface ChatSessionQuery{
    id:number
    generated_session:string,
    title:string
}

export interface User{
    id: number;
    providerId: string;
    email: string;
    firstName: string;
    lastName: string;
    picture:string;
    token:string;

}

export class ChatQueryState{
    private chatState: BehaviorSubject<string>;
    private chatLoading: BehaviorSubject<boolean>;
    private chatError: BehaviorSubject<string | null>;  
    private chatQuery: BehaviorSubject<string | null>;
    private chatConversation: BehaviorSubject<Conversation[]>
    private gqldocs:BehaviorSubject<DocumentNode>
    private sessionId:BehaviorSubject<string | null>
    private openDialog:BehaviorSubject<boolean>
    private chatSessionQueryList:BehaviorSubject<ChatSessionQuery[]>
    private chatSessionQueryListLoad:BehaviorSubject<boolean>
    private loggedUser:BehaviorSubject<User | null> 
    
    
   

    constructor() {
        this.chatState = new BehaviorSubject<string>('');
        this.chatLoading = new BehaviorSubject<boolean>(true);
        this.chatError = new BehaviorSubject<string | null>(null);
        this.chatQuery = new BehaviorSubject<string | null>(null);
        this.chatConversation = new BehaviorSubject<Conversation[]>([]);
        this.gqldocs = new BehaviorSubject<DocumentNode>(legalQuery)
        this.sessionId = new BehaviorSubject<string | null>(null);
        this.openDialog = new BehaviorSubject<boolean>(false)
        this.chatSessionQueryList = new BehaviorSubject<ChatSessionQuery[]>([])
        this.chatSessionQueryListLoad = new BehaviorSubject<boolean>(true)
        this.loggedUser = new BehaviorSubject<User | null>(null);
       
    }

    filterSessionQueryList(criteria: string): ChatSessionQuery[] {
        const sessionList = this.chatSessionQueryList.getValue();
        const filtered = sessionList.filter(session => session.title.toLowerCase().includes(criteria.toLowerCase()));
        if (criteria === "" && filtered.length === 0) {
            this.chatSessionQueryList.next(sessionList);
            return sessionList
        } else {
            return filtered

        }
       
    }
    getLoggedUserValue = () => this.loggedUser.value
    getChatConversationValue = () => this.chatConversation.value
    getSessionQueryListValue = () => this.chatSessionQueryList.value
    getChatSessionQueryListLoad = () => this.chatSessionQueryListLoad.asObservable()
    getChaSessionQueryListLoadValue = () => this.chatSessionQueryListLoad.value
    setChatSessionQueryListLoad(isLoading:boolean){
        this.chatSessionQueryListLoad.next(isLoading)
    }

    getChatError = () => this.chatError.asObservable();

    getChatSessionQueryList = () => this.chatSessionQueryList.asObservable()

    getLoggedUser = () => this.loggedUser.asObservable()

    setLoggedUser(user: User | null) {
        this.loggedUser.next(user);
    }
    setChatSessionQueryList(chatSession:ChatSessionQuery | ChatSessionQuery[]){
        const sessionList = this.chatSessionQueryList.getValue()
        if(Array.isArray(chatSession)){
            this.chatSessionQueryList.next([...sessionList,...chatSession])
        }else{
            this.chatSessionQueryList.next([...sessionList,chatSession])
        }
      
    }

    getOpenDialog(){
        return this.openDialog.asObservable()
    }

    setOpenDialog(isOpen:boolean){
        this.openDialog.next(isOpen)
        
    }

    getSessionId(){
        return this.sessionId.asObservable();
    }

    setSessionId(sessId:string){
        if(this.sessionId.getValue()!== sessId){
             this.sessionId.next(sessId);
        }
       
    }

    getGqlDocs(){
        return this.gqldocs.asObservable();
    }

    setGqlDocs(gqlDoc:DocumentNode){
        this.gqldocs.next(gqlDoc)
    }
    
    getChatConversion(){
        return this.chatConversation.asObservable();
    }

    setChatConversion(convrstion:Conversation[] | Conversation){
        const state = this.chatConversation.value;
        if(Array.isArray(convrstion)){
            this.chatConversation.next([...state, ...convrstion])
        }else{
             this.chatConversation.next([...state,convrstion])
        }
       
       
    }
    clearChatConversation(){
        this.chatConversation.next([])
    }
    getQuery(): Observable<string | null> {
        return this.chatQuery.asObservable();
    }
    setQuery(query: string | null): void {
        this.chatQuery.next(query);
    }
    getError():Observable<string | null> {
        return this.chatError.asObservable();
    }
    setError(error: string | null): void {
        this.chatError.next(error);
    }
    setChatState(state: string): void {
        this.chatState.next(state);
    }

    getState():Observable<string> {
        return this.chatState.asObservable();
    }

    isLoading(): Observable<boolean> {
        return this.chatLoading.asObservable()
    }
    setLoading(loading: boolean): void {
        this.chatLoading.next(loading);
    }

    initialize() {
        console.log("ChatQueryState initialized");
    }

}