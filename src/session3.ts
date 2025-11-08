// type casting
// const user_input = document.querySelector('#user-input')! as HTMLInputElement;


// console.log(user_input.value);




// class FawryPayment implements PaymentGateway{
//     total: number = 0;
//     token: string = '';
//     authenticate(api_key: string): string {
//         return api_key;
//     }
//     checkout(total: number){
//         console.log(`proccessing payment using fawry with total: ${total}`);
        
//     }
// }
// class WalletPayment implements PaymentGateway{
//     total: number = 0;
//     token: string= '';
//     authenticate(api_key: string): string {
//         return api_key;
//     }
//     checkout(total: number): void {
//         console.log(`proccessing payment using wallet with total: ${total}`);
//     }

// }
// class PaymobPayment implements PaymentGateway{
//     total: number = 0;
//     token: string= '';
//     authenticate(api_key: string): string {
//         return api_key;
//     }
//     checkout(total: number): void {
//         console.log(`proccessing payment using paymob with total: ${total}`);

//     }

// }
// interface PaymentProps{
//     total: number ;
//     token?: string;
// }
// interface PaymentMethods{
//     authenticate?(api_key: string): string
//     checkout(total: number,token: string): void
// }
// interface PaymentGateway extends PaymentProps,PaymentMethods{
// };


// type PaymentProps = {
//     total: number ;
//     token?: string;
// }
// type PaymentMethods = {
//     authenticate?(api_key: string): string
//     checkout(total: number,token: string): void
// }
// type PaymentGateway = PaymentProps & PaymentMethods;


// type typ1 = number | string;
// type typ2 = boolean | number;

// type typ3 = typ1 & typ2;
// const ob:typ3 = 1;


// class Order{
//     constructor(public gateway: PaymentGateway){
//     }
//     process(total: number){
//         const token = this.gateway.authenticate('1');
//         this.gateway.checkout(total,token);
//     }
// }

// const payment_gateway = document.querySelector('#payment_gateway')! as HTMLSelectElement;

// payment_gateway.addEventListener('change',function(e){
//     let gateway: PaymentGateway;
//     switch ((e.target as HTMLSelectElement)!.value) {
//         case 'wallet':
//                 gateway = new WalletPayment;
//             break;
//             case 'paymob':
//                 gateway = new PaymobPayment;
//             break;
//             case 'fawry':
//                 gateway = new FawryPayment;
//             break;
//         default:
//                 gateway = new FawryPayment;
//             break;
//     }
//     const order = new Order(gateway);
//     order.process(100);
    
// })


// type role = 'user' | 'admin';
// type Numric = number | string;
// type summation = (a:number,b:number) => string;
// interface summation {
    // (a:number,b:number): string;
// } 






// interface User{
//     id: number,
//     name?: string
// };

// let add: summation;
// add = (a: number,b: number) => a.toString() + b.toString();



// type User = {
//     id?: number,
//     name: string,
//     [media: string]: string | number | string[] | undefined,
//     photos: string[]
// }
// const user:User = {
//     id: 1,
//     name: '',
//     email: '',
// }





// console.log(add(1,'2'));
// function getProp(ob: object,key: string){
//     if(key in ob){
//         return ob[key as keyof typeof ob];
//     }else{
//         throw new Error('key not exist inside object');
//     }
// }
// const user = {
//     id: 1,
//     name: 'sayed',
//     email: 'sayed@gmail.com'
// }

// console.log(getProp(user,'image'));


// class User{
//     constructor(public user_name: string){
        
//     }
// }
// class Admin{
//     constructor(public admin_name: string){

//     }
// }

// function printName(ob: User | Admin) {
//     if(ob instanceof User){
//         console.log(ob.user_name);
//     }else{
//         console.log(ob.admin_name);
//     }
// }




// type Numric = string | number;

// function add(a: number,b:string): string
// function add(a: string,b:number): string
// function add(a: string,b:string): string
// function add(a: number,b:number): number
// function add(a: Numric,b: Numric){
//     if(typeof a == 'string' || typeof b == 'string'){
//         return (a as string) + b;
//     }
//     return a + b;
// }
// const result = add('2','1');
// console.log(result.length);


// document.querySelector('#user-input')?.addEventListener()?.
// type User = {
//     id: number,
//     permissions?: {
//         create?:['post','comment']
//     }
// }
// const user: User = {
//     id: 1
// }

// user.permissions?.create?.[0];


// const x ='';
// const y =x ?? 0;

// console.log(y);



// function merge<T extends object, U extends object>(ob1: T,ob2: U){
//     return Object.assign({},ob1,ob2);
// }
// const mergedOb = merge({id: 1},{});
// console.log(mergedOb);


// class DataStorage<T>{
//     private data: T[] = [];
//     addItem(item: T,index: number){
//         this.data.splice(index,0,item);
//     }
//     removeItem(item: T){
//         this.data.splice(this.data.indexOf(item),1)
//     }
//     getItems(){
//         return this.data;
//     }
// }
// const storage = new DataStorage<string>;
// storage.addItem('a',0)
// storage.addItem('b',2)
// storage.addItem('c',1)
// storage.removeItem('a');
// console.log( storage.getItems());



// function getProp<T extends object,U extends keyof T>(ob: T,key: U){
//     return ob[key];
// }

// getProp({id: 1,name: 'sayed'},'email')



// const arr: Array<number> = [1,2,3];


// const prom: Promise<string>= new Promise((res,rej)=>{
//     res("welcome");
// })

// prom.then((message) => console.log(message.length))


// type User = {
//     id: number,
//     name: string
// };

// let user:  Readonly<User>;
// user = {
//     id: 1,
//     name: 'ahmed'
// }
// user.id = 3;


// console.log(user.id);