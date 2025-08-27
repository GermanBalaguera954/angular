export interface Product {
    description: string;
    price: number;
}

const phone: Product = {
    description: 'iPhone 12',
    price: 1200,
};

const tablet: Product = {
    description: 'iPad Air',
    price: 900,
};

interface TaxCalculationOptions {
    tax: number;
    products: Product[];
}

export function taxCalculation(options: TaxCalculationOptions): [number, number] {
    const { tax, products } = options;
    let total = 0;

    products.forEach(({ price }) => {
        total += price;
    });

    return [total, total * tax];
}

// const shoppingCart: Product[] = [phone, tablet];
// const tax = 0.15;

// const [total, totalTax] = taxCaculation({
//     products: shoppingCart,
//     tax: tax
// });

// console.log('Total: ', total);
// console.log('Tax: ', totalTax);