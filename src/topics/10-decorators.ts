function classDecorator<T extends { new(...args: any[]): {} }>(
    constructor: T
) {
    return class extends constructor {
        newProperty = "new property";
        hello = "override";
    }
}


@classDecorator
export class SuperClass {

    public myProperty: string = "Hola Mundo";
    print() {
        console.log('Hola Mundo desde un método');
    }
}

console.log(SuperClass);

const myClass = new SuperClass();
console.log(myClass);

