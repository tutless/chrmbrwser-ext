export default class LoggedUserDto{

    email: string;
    name: string;
    picture:string;
    token:string

    constructor() {
       
        this.email = '';
        this.name = '';
        this.picture = '';
        this.token = '';
    }

  

    getEmail(): string {
        return this.email;
    }

    getName(): string {
        return this.name;
    }

    getPicture(): string {
        return this.picture;
    }

    getToken(): string {
        return this.token;
    }


    setEmail(email: string) {
        this.email = email;
    }

    setName(name: string) {
        this.name = name;
    }

    setPicture(picture: string) {
        this.picture = picture;
    }

    setToken(token: string) {
        this.token = token;
    }
}