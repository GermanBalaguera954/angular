export interface Passennger {
    name: string;
    children?: string[];
}
export const passenger1: Passennger = {
    name: 'German',
};

export const passenger2: Passennger = {
    name: 'Melissa',
    children: ['Natalia', 'Gabriel'],
};


const printChildren = (passenger: Passennger) => {

    const howManyChildren = passenger.children?.length || 0;

    console.log(howManyChildren);
}

printChildren(passenger1);
printChildren(passenger2);