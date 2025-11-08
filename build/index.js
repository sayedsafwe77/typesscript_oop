import { usersMockData } from "./data/users.js";
class UserLocalData {
    getUsers() {
        return new Promise(resolve => {
            resolve(usersMockData);
        });
    }
    getUserById(id) {
        return new Promise(resolve => {
            resolve(usersMockData.find(user => user.id === id));
        });
    }
}
class UserBackendData {
    async getUsers() {
        const res = await fetch("https://dummyjson.com/users");
        const data = await res.json();
        return data.users;
    }
    async getUserById(id) {
        const res = await fetch(`https://dummyjson.com/users/${id}`);
        const data = await res.json();
        return data.users;
    }
}
class UserDataResolver {
    static getUserDataSource() {
        if (this.useBackend) {
            return new UserBackendData;
        }
        else {
            return new UserLocalData;
        }
    }
}
UserDataResolver.useBackend = false;
(async () => {
    const users = await UserDataResolver.getUserDataSource().getUsers();
    console.log(users);
})();
//# sourceMappingURL=index.js.map