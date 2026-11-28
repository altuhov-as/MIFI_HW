const receiptTitle = "Расчёт скидки"

function calcDiscountedPrice(price: number, percent: number): number {
  return price - (price * percent) / 100
}

function printReceipt(price: number, percent: number): void {
  const finalPrice = calcDiscountedPrice(price, percent)
  console.log(`${receiptTitle}: цена ${price}, скидка ${percent}%, к оплате ${finalPrice}`)
}

printReceipt(2000, 15)
