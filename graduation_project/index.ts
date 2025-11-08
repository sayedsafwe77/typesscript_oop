// add function to get all users

import { usersMockData } from "./data/users.js";
import { UserInterface } from "./types/global.js";
interface UserProviderInterface {
    getUsers(): any;
    getUserById(id: number): any;
  }
// add function to get single user by id
class UserLocalData implements UserProviderInterface{
    getUsers(){
        return new Promise(resolve =>{
            resolve(usersMockData);
        });
    }
    getUserById(id: number){
        return new Promise(resolve =>{
            resolve((usersMockData as UserInterface[]).find(user => user.id === id));
        })
    }
}
class UserBackendData implements UserProviderInterface{
    async getUsers(): Promise<User[]>{
        const res = await fetch("https://dummyjson.com/users");
        const data = await res.json();
        return data.users;
    }
    async getUserById(id: number): Promise<User>{
        const res = await fetch(`https://dummyjson.com/users/${id}`);
        const data = await res.json();
        return data.users;
    }
}
class UserDataResolver{
    static useBackend: boolean = false;

    static getUserDataSource(): UserProviderInterface{
        if(this.useBackend){
            return new UserBackendData;
        }else{
            return new UserLocalData;
        }
    }
}
(async ()=>{
    const users = await UserDataResolver.getUserDataSource().getUsers();
    console.log(users);
})()
