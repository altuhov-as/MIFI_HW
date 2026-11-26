"use strict";
function calcDiscountedPrice(price, percent) {
    return price - price * (percent / 100);
}
console.log(calcDiscountedPrice(2000, 15));
