import calculateSubtotal from "../calculate.js";
import calculateTotalPrice from "../discount.js";

describe("calculateSubtotal", () => {
    test("should calculate total price correctly", () => {
        const order = [
            { name: "red", quantity: 1},
            { name: "green", quantity: 1}
        ];
        expect(calculateSubtotal(order)).toBe(90)
    });
});

describe("calculateTotalPrice", () => {
    test("should calculate price without any discount", () => {
        const items = [
            { name: "red", quantity: 1},
            { name: "green", quantity: 1}
        ];
        expect(calculateTotalPrice(items, false)).toBe(90)
    })

    test("should apply 10% member discount", () => {
        const items = [
            { name: "red", quantity: 1},
            { name: "green", quantity: 1}
        ];
        expect(calculateTotalPrice(items, true)).toBe(81)
    })

    test("should apply 5% special discount (orange >= 2)", () => {
        const items = [
            { name: "red", quantity: 1},
            { name: "orange", quantity: 2}
        ];
        expect(calculateTotalPrice(items, false)).toBe(275.5)
    })

    test("should apply both member and special discount", () => {
        const items = [
            { name: "red", quantity: 1},
            { name: "green", quantity: 2},
            { name: "pink", quantity: 1}
        ];
        expect(calculateTotalPrice(items, true)).toBe(178.5)
    })
})