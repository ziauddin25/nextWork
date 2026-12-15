export function calculate (a, b) {
    return a + b;
}

export function calculateDiscount (price, discount) {
    const final_price = price - (price * discount / 100);
    return final_price;
}

export function calculateTax (price, tax) {
    const final_tax = price * tax / 100;

    return final_tax;
}
