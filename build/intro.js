class Person {
    constructor(name, email) {
        this.name = name;
        this.email = email;
    }
    setName(name) {
        if (name.length > 0) {
            this.name = name.replace(/[^a-zA-Z]/g, '');
        }
    }
    getName() {
        return this.name;
    }
}
class Employee extends Person {
    constructor(name, email, department) {
        super(name, email);
        this.department = department;
    }
}
const user1 = new Employee('sayed', 'sayed@gmail.com', 'tech');
user1.setName('');
console.log(user1.getName());
;
const user2 = new Person('mohamed', 'mohamed@gmail.com');
//# sourceMappingURL=intro.js.map