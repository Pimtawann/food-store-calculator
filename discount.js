import calculateSubtotal from "./calculate.js";

function applyMemberDiscount(totalPrice) {
    return totalPrice * 10 / 100;
}

function applySpecialItemDiscount(items, totalPrice) {
    let hasSpecialItem = false;

    for (let i = 0; i < items.length; i++) {
        const orderItem = items[i];

        if ((orderItem.name === "orange" || orderItem.name === "pink" || orderItem.name === " green") && orderItem.quantity >= 2) {
            hasSpecialItem = true;
        }
    }
    return hasSpecialItem ? totalPrice * 5 / 100 : 0;
}

function calculateTotalPrice(items, hasMemberCard) {
    const totalPrice = calculateSubtotal(items);

    let discount = 0;

    if (hasMemberCard) {
        discount += applyMemberDiscount(totalPrice);
    }

    discount += applySpecialItemDiscount(items, totalPrice);

    return totalPrice - discount;
}

export default calculateTotalPrice;