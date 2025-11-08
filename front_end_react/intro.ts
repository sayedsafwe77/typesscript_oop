// let message: array = "Welcome to the TypeScript project!";
// message = [];


// function greet(name: string | number = 'sayed'): string | number | undefined {
//     console.log('asdkasniodbasd');
    
//     return ;
// }
// let value: unknown;

// value = "Hello TypeScript!";
// value = 42;
// value = { name: "Sayed" };






// ❌ You cannot use it directly — compiler will complain
// console.log(value.toUpperCase()); // Error: Object is of type 'unknown'

// ✅ You must narrow it first
// if (typeof value === "string") {
//   console.log(value.toUpperCase()); // Safe now ✅
// }

// if (typeof value === "number") {
//   console.log(value.toFixed(2)); // Also safe ✅
// }

// enum Status {
//     Approved = 'approved',
//     Pending ,
//     Rejected
// }
// console.log(Status.Approved); // 0

// type Role =  {
//     id: number,
//     name: string,
//     permissions: Permission[]
// };
// type Permission = {
//     id: number,
//     name: string
// }
// type User = {
//     id: number,
//     first_name: string,
//     last_name: string,
//     mobile: string,
//     email: string,
//     profession: string | null,
//     verified: boolean,
//     status: Status,
//     type: string | null,
//     roles: Role[],
//     address: string | null,
//     sales_type?: string | null,
//     [key: string]: any
// };
// type Gender = 'male' | 'female';
// interface Hair{
//     color: string,
//     type: string
// }
// type Coordinates = {
//     lat: number,
//     lng: number
// }
// interface Address{
//     address: string,
//     city: string,
//     postalCode: string,
//     state:  string,
//     country: string,
//     coordinates: Coordinates
// }
// interface Company{
//     address: Address
// }
// interface User {
//     id: number,
//     firstName: string,
//     lastName: string
//     maidenName: string
//     age: number,
//     gender: Gender,
//     email: string,
//     phone: string,
//     username: string,
//     password: string,
//     birthDate: string,
//     image: string,
//     bloodGroup: string,
//     height: number,
//     weight: number,
//     heir: Hair
//     ip: string,
//     address:Address,
//     // company: ,
//     macAddress: string,
//     university: string,
// }









// interface Admin extends User{
//     admin_type: 'admin' | 'super-admin',
// }

// async function getUser(url: string): Promise<User>{
//     const response = await fetch(url);
//     const data: User = await response.json();
//     return data;
// };
// (async ()=>{
//     const user = await getUser('https://api.example.com/user/1');
//     console.log(user.getFullName());
// })()

// class User{
//     constructor(
//         public firstName: string,
//         public lastName: string
//     ){}

//     getFullName(): string{
//         return `${this.firstName} ${this.lastName}`;
//     }
// }



// document.querySelector(".fetch-info")?.addEventListener("click", fun1);
// async function fun1(e) {
//     const f_name = 'sayed';
//   const res = await fetch("https://dummyjson.com/users/1");
//   const data = await res.json();
//   const info_container = document.querySelector(".profile");

//   if (info_container) {
//     const nameElement = info_container.querySelector(".name");
//     const emailElement = info_container.querySelector(".email");

//     if (nameElement && emailElement) {
//       nameElement.textContent = data.firstName + " " + data.lastName;
//       emailElement.textContent = data.email;
//     }
//   }
//   //   document.querySelector(".profile").classList.remove("hidden");
// }


// function printStatusCode(code: string | number) {
//     if(typeof code == 'string'){
//         console.log(`My status code is ${code.}.`)
//     }
//   }
//   printStatusCode(404);
//   printStatusCode('404');
  
// interface AppEvent{
//     title: string,
//     date: Date,
//     location?: {
//         address: string,
//         city: string,
//         country: string
//     },
//     description?: string,
// }
// const event1: AppEvent  ={
//     title: "TypeScript Conference",
//     date: new Date("2024-09-15"),
// }

// console.log(event1.location?.address);
// document.querySelector('.event-title')?.addEventListener('click',function(){
//     console.log(event1.title);
// })

// type User = {
//     name:string,
//     age?:number
// }


// Array.from(document.querySelectorAll('p')).map((e) => e.addEventListener('input',logName));
// function logName(this: HTMLInputElement){
//     console.log((this as HTMLInputElement).value);
    
// }

// interface User{
//     name: string,
//     age: number,
//     profession?: string
// }
// function displayUserName(user:User) {
//     console.log(user.name);
// }
// displayUserName((({f_name: 'sayed'} as unknown)) as User);
// interface PersonInterface{
//     setName(name: string): void,
//     getName(): string
// }
// abstract class Person implements PersonInterface{
//     constructor(protected name: string ,private email: string){
//     }
//     setName(name: string): void{
//         if(name.length > 0){
//             this.name = name.replace(/[^a-zA-Z]/g,'');
//         }
//     }
//     getName(): string| null{
//         return this.name;
//     }
// }
// class Employee extends Person{
//     department: string;
//     constructor(name: string,email: string,department: string){
//         super(name,email);
//         this.department = department;
//     }
    
// }
// const user1 = new Employee('sayed','sayed@gmail.com','tech'); // -> ob name -> sayed
// const user2 = new Person('mohamed','mohamed@gmail.com'); // -> ob name -> mohamed
// console.log(user2.name);



// abstract class Car{
//     constructor(protected brand: string,protected model: string){}
//     abstract getDetails(): string;
// }
// class Sedan extends Car{
//     constructor(brand: string,model: string,private seatingCapacity: number){
//         super(brand,model);
//     }
//     getDetails(): string {
//         return `${this.brand} ${this.model} with seating capacity of ${this.seatingCapacity}`;
//     }
// }
// class SUV extends Car{
//     constructor(brand: string,model: string,private fourWheelDrive: boolean){
//         super(brand,model);
//     }
//     getDetails(): string {
//         return `${this.brand} ${this.model} with four wheel drive: ${this.fourWheelDrive}`;
//     }
// }




// create class for dealing with user
class User{}