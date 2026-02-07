/*function signature/sample */
function newPrice(currentPrice , discount ) {
    if (typeof currentPrice !== "number" || typeof discount !== "number"){
        return "Invalid";
    }
    if (discount < 0 || discount > 100) {
        return "Invalid";
    }

    let discountAmount = (currentPrice * discount) / 100;
    let totalPrice = currentPrice - discountAmount;

    return totalPrice.toFixed(3);
          // You have to write your code here
}

// console.log(newPrice(2000,17.17));

