function calcDiscountedPrice(price: number, percent: number) {
    return price - price * (percent / 100)
}

console.log(calcDiscountedPrice(2000, 15))