export const DISCOUNT_THRESHOLD = 100
export const DISCOUNT_RATE = 0.1

export function getLineTotal(price, quantity) {
    const subtotal = price * quantity
    const discount = quantity >= DISCOUNT_THRESHOLD ? subtotal * DISCOUNT_RATE : 0
    return Math.round((subtotal - discount) * 100) / 100
}