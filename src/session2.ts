// const btn = document.querySelector('#btn1');
// btn?.addEventListener('click',handleClick);
// function handleClick(){
//     console.log('...fetching data from backend');
//     fetchingData()
// }
// this function will return list of products from backend
// function fetchingData(){
//     console.log('in fetching data');
// }


// let fname: string = 'sayed';
// fname = '';


// let lname: string = 'sayed';
// lname = '';


// string number boolean number[]  string[] {id?: number,name: string} any
// let fname: unknown;
// fname = 12;
// fname = '';
// if(typeof fname == 'string'){
//     fname.toLowerCase();
// }else if(Array.isArray(fname)){
//     fname.filter((ele: any) => ele.price > 30);
// }

// type fetchResponse = (r: Response) => void;

// function fetchData(url: string,call: fetchResponse){
//     fetch(url).then((response) => call(response));
// }


// fetchData('',getResponse)


// function getResponse(){
    
// }




// let arr: [(number | string),number] = [1,2];


// type Department = 'marketing' | 'IT';
// abstract class User{
//     constructor(public name: string,public readonly id: string){
//     }
//     abstract getSalary(): number;
// }
// class Employer extends User{
//     constructor(name: string,id: string,public department: Department){
//         super(name,id);
//     }
//     getSalary(): number {
//         return 1;
//     }
// }

// const user = new Employer('ahmed','3','marketing');

// console.log(user.id);

// singlton

// class Database{
//     static connection: Database;
//     private constructor(){
//         Database.connection = 'connected to database';
//     }
//     static connect(){
//         if(!Database.connection){
//             Database.connection = new Database;
//         }
//         return Database.connection;
//     }
// }
// const ob1 = Database.connect();
// const ob2 = Database.connect();
// type Ob = {
//     id?: number,
//     name: string
// }
// type Department = 'm' | 't';
// type Department = number | string;
// type Department = (a: number) => [number];
// interface Ob {
//     id?: number,
//     name: string
// }
// const ob: Ob = {
//     id: 1,
//     name: 'ahmed'
// }
// delete ob.id;
// type userInfo = {
//     name: string,
//     email: string,
//     address: string
// }
// interface Transaction{
//     transaction_id: string;
// }
// interface Order{
//     total?: number;
// }

// interface Gateway extends Order,Transaction{
//     pay?(total: number,user_info: userInfo): string
// }

// class p implements Gateway{
    // constructor(public total: number,public transaction_id:string){

    // }
    // pay(total: number, user_info: userInfo): string {
    //     return `order with total${total} is procession with user info ${user_info}`;
    // }
// }
// class C implements Gateway{
//     constructor(public total: number,public transaction_id:string){
//     }
//     pay(total: number, user_info: userInfo): string {
//         return `order with total${total} is procession with user info ${user_info}`;
//     }
// }
// class A extends p,C{
// }