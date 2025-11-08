function Logger(message: string) {
    return function(target: Function){
        console.log('running decorator...');
        console.log(message);
        console.log(target);
    }
}

function WithTemplate(template: string,hookId: string){
    return function<T extends {new(...args: any[]): {name: string}}>
    (originalConstructor: T) {
        return class extends originalConstructor{
            constructor(..._: any[]){
                super();
                const element = document.getElementById(hookId);
                if(element){
                    element.innerHTML = template;
                    const header = document.querySelector('h1');
                    if(header){
                        header.textContent= (new originalConstructor).name;
                    }
                }
            }
        }
    }
}
function logProperty(target: any,propertyName: string) {
    console.log('Running property decorator...');
    console.log(target);
    console.log(propertyName);
}
function logAccessor(target: any,accessorName: string,descriptor: PropertyDescriptor){
    console.log('Running Accessor Decorator...');
    console.log(target);
    console.log(accessorName);
    console.log(descriptor);
}
function logMethodDecorator(target: any,methodName: string,descriptor: PropertyDescriptor){
    console.log('Running Method Decorator...');
    console.log(target);
    console.log(methodName);
    console.log(descriptor);
}
function logParameterDecorator(target: any,methodName: string,position: number){
    console.log('Running Parameter Decorator...');
    console.log(target);
    console.log(methodName);
    console.log(position);
}
function Autobind(_: any,_2: any,descriptor: PropertyDescriptor){
    const originalMethod = descriptor.value;
    const adjDescriptor: PropertyDescriptor = {
        configurable: true,
        enumerable: false,
        get(){
            const bound = originalMethod.bind(this);
            return bound;
        }
    }
    return adjDescriptor;
}
// @Logger('Logging Person') @WithTemplate('<h1>welcome person</h1>','app')
// class Person{
//     name = 'sayed';
//     constructor(){
//         console.log('creating new person');
//     }
// }
// new Person;


class Printer{
    message= 'welcome there!';
    
    @Autobind
    printMessage(){
        console.log(this.message);
    }
}
const p  =new Printer;
document.querySelector("#btn")?.addEventListener('click',p.printMessage);
// class Product{
//     @logProperty
//     title: string;
//     private _price: number;
//     constructor(title: string){
//         this.title = title;
//         this._price = 0;
//     } 
//     @logAccessor
//     set price(price: number){
//         if(price > 0){
//             this._price = price;
//         }else{
//             throw new Error('price must be greater than 0');
//         }
//     }
//     @logMethodDecorator
//     getPriceWithTax(@logParameterDecorator tax: number){
//         return this._price * (1 + tax);
//     }
// }

