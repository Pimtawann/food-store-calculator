import foodMenu from "./menu.js";

function calculateSubtotal (order) {
    let subtotal = 0;

    for (let i = 0; i < order.length; i++) {
        const orderItem = order[i]

        for (let j = 0; j < foodMenu.length; j++) {
            const menuItem = foodMenu[j];

            if (orderItem.name === menuItem.name){
                subtotal += menuItem.price * orderItem.quantity;
            }
        }
    } return subtotal
}

export default calculateSubtotal