var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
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
var _a;
function Logger(message) {
    return function (target) {
        console.log('running decorator...');
        console.log(message);
        console.log(target);
    };
}
function WithTemplate(template, hookId) {
    return function (originalConstructor) {
        return class extends originalConstructor {
            constructor(..._) {
                super();
                const element = document.getElementById(hookId);
                if (element) {
                    element.innerHTML = template;
                    const header = document.querySelector('h1');
                    if (header) {
                        header.textContent = (new originalConstructor).name;
                    }
                }
            }
        };
    };
}
function logProperty(target, propertyName) {
    console.log('Running property decorator...');
    console.log(target);
    console.log(propertyName);
}
function logAccessor(target, accessorName, descriptor) {
    console.log('Running Accessor Decorator...');
    console.log(target);
    console.log(accessorName);
    console.log(descriptor);
}
function logMethodDecorator(target, methodName, descriptor) {
    console.log('Running Method Decorator...');
    console.log(target);
    console.log(methodName);
    console.log(descriptor);
}
function logParameterDecorator(target, methodName, position) {
    console.log('Running Parameter Decorator...');
    console.log(target);
    console.log(methodName);
    console.log(position);
}
function Autobind(_, _2, descriptor) {
    const originalMethod = descriptor.value;
    const adjDescriptor = {
        configurable: true,
        enumerable: false,
        get() {
            const bound = originalMethod.bind(this);
            return bound;
        }
    };
    return adjDescriptor;
}
let Printer = (() => {
    var _a;
    let _instanceExtraInitializers = [];
    let _printMessage_decorators;
    return _a = class Printer {
            constructor() {
                this.message = (__runInitializers(this, _instanceExtraInitializers), 'welcome there!');
            }
            printMessage() {
                console.log(this.message);
            }
        },
        (() => {
            const _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
            _printMessage_decorators = [Autobind];
            __esDecorate(_a, null, _printMessage_decorators, { kind: "method", name: "printMessage", static: false, private: false, access: { has: obj => "printMessage" in obj, get: obj => obj.printMessage }, metadata: _metadata }, null, _instanceExtraInitializers);
            if (_metadata) Object.defineProperty(_a, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        })(),
        _a;
})();
const p = new Printer;
(_a = document.querySelector("#btn")) === null || _a === void 0 ? void 0 : _a.addEventListener('click', p.printMessage);
//# sourceMappingURL=decorators.js.map