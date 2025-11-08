interface ValidatorConfig{
    [property: string]: {
        [validatableProp: string]: string[]
    }
}
const regesteredValidator: ValidatorConfig = {};
enum ValidationRules{
    Required = 'required',
    Positive = 'positive'
}
function Required(target: any,propertyName: string){
    regesteredValidator[target.constructor.name] = {
        ...regesteredValidator[target.constructor.name],
        [propertyName]: [ValidationRules.Required]
    }
}
function Positive(target: any,propertyName: string){
    regesteredValidator[target.constructor.name] = {
        ...regesteredValidator[target.constructor.name],
        [propertyName]: [ValidationRules.Positive]
    }
}
function validate(ob: any){
    const validatorClassName = ob.constructor.name;
    const validationOb = regesteredValidator[validatorClassName];
    let isValid = true;
    for (const property in validationOb) {
        for (const rule of validationOb[property]) {
            switch(rule){
                case ValidationRules.Required:
                    isValid = isValid && !!ob[property];
                    break;
                case ValidationRules.Positive:
                    isValid = isValid && (ob[property] > 0);
            }
        }
    }
    return isValid;
}

class Course{
    @Required
    title: string;
    @Positive
    price: number;
    constructor(title: string,price: number){
        this.title = title;
        this.price = price;
    }
}

document.querySelector('#create_course_form')?.addEventListener('submit',event =>{
    event.preventDefault();
    const titleEle = document.querySelector('#course_title') as HTMLInputElement;
    const priceEle = document.querySelector('#course_price') as HTMLInputElement;
    const title = titleEle.value;
    const price = +priceEle.value;
    if(!validate(new Course(title,price))){
        alert('invalid values');
    }
})