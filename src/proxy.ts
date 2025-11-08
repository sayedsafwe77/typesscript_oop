// const person = { name: "Alice", age: 25 };
// type dynamicObject = {
//     [prop: string]: any
// }
// const handler = {
//   get(target: dynamicObject, property: string) {
//     console.log('accessing property in: ',target);
//     return property in target ? target[property] : "Property not found";
//   },
//   set(target: dynamicObject, property: string, value: number | string) {
//     if (property === "age" && typeof value !== "number") {
//       throw new Error("Age must be a number");
//     }
//     target[property] = value;
//     return true;
//   },
//   has(target: dynamicObject,propery: string){
//     console.log('accessing: ',target);
//     console.log('read: ',propery);
//     return false;
//   }
// };

// const proxyPerson = new Proxy(person, handler);

// console.log('name' in proxyPerson); // Alice
// console.log(proxyPerson.gender); // Property not found
// proxyPerson.age = 30; // Works fine
// proxyPerson.age = "thirty"; // Throws an error


const person = { name: "Alice", age: 25 };

console.log(Reflect.get(person, "name")); // Alice
Reflect.set(person, "age", 30);
console.log(person.age); // 30