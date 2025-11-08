var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var _a;
const regesteredValidator = {};
var ValidationRules;
(function (ValidationRules) {
    ValidationRules["Required"] = "required";
    ValidationRules["Positive"] = "positive";
})(ValidationRules || (ValidationRules = {}));
function Required(target, propertyName) {
    regesteredValidator[target.constructor.name] = Object.assign(Object.assign({}, regesteredValidator[target.constructor.name]), { [propertyName]: [ValidationRules.Required] });
}
function Positive(target, propertyName) {
    regesteredValidator[target.constructor.name] = Object.assign(Object.assign({}, regesteredValidator[target.constructor.name]), { [propertyName]: [ValidationRules.Positive] });
}
function validate(ob) {
    const validatorClassName = ob.constructor.name;
    const validationOb = regesteredValidator[validatorClassName];
    let isValid = true;
    for (const property in validationOb) {
        for (const rule of validationOb[property]) {
            switch (rule) {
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
let Course = (() => {
    var _a;
    let _title_decorators;
    let _title_initializers = [];
    let _title_extraInitializers = [];
    let _price_decorators;
    let _price_initializers = [];
    let _price_extraInitializers = [];
    return _a = class Course {
            constructor(title, price) {
                this.title = __runInitializers(this, _title_initializers, void 0);
                this.price = (__runInitializers(this, _title_extraInitializers), __runInitializers(this, _price_initializers, void 0));
                __runInitializers(this, _price_extraInitializers);
                this.title = title;
                this.price = price;
            }
        },
        (() => {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _title_decorators = [Required];
            _price_decorators = [Positive];
            __esDecorate(null, null, _title_decorators, { kind: "field", name: "title", static: false, private: false, access: { has: obj => "title" in obj, get: obj => obj.title, set: (obj, value) => { obj.title = value; } }, metadata: _metadata }, _title_initializers, _title_extraInitializers);
            __esDecorate(null, null, _price_decorators, { kind: "field", name: "price", static: false, private: false, access: { has: obj => "price" in obj, get: obj => obj.price, set: (obj, value) => { obj.price = value; } }, metadata: _metadata }, _price_initializers, _price_extraInitializers);
            if (_metadata) Object.defineProperty(_a, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        })(),
        _a;
})();
(_a = document.querySelector('#create_course_form')) === null || _a === void 0 ? void 0 : _a.addEventListener('submit', event => {
    event.preventDefault();
    const titleEle = document.querySelector('#course_title');
    const priceEle = document.querySelector('#course_price');
    const title = titleEle.value;
    const price = +priceEle.value;
    if (!validate(new Course(title, price))) {
        alert('invalid values');
    }
});
//# sourceMappingURL=validator.js.map