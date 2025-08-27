export class Person {
    // public name: string;
    // public address: string;

    constructor(
        public name: string,
        public address: string = 'No address'
    ) { }
}

// export class Hero extends Person {

//     constructor(
//         public alterEgo: string,
//         public age?: number,
//         public realName?: string,
//     ) {
//         super(realName, 'New York');
//      }
// }

export class Hero {

    constructor(
        public alterEgo: string,
        public person: Person,
        public age?: number,
        public realName?: string,
    ) { }
}

const tony = new Person('Tony Stark', 'New York');
const ironman = new Hero('Ironman', tony, 45, 'Tony');
console.log(ironman);