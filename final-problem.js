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


/*function signature/sample */
function validOtp(otp) {
    if ( typeof otp !== "string") {
        return "Invalid";
    }

    if (otp.length === 8 && otp.startsWith("ph-")) {
        return true;
    }
    else {
        return false;
    }
          // You have to write your code here
}


/*function signature/sample */
function finalScore (omr) {
    
    if (typeof omr !== "object" || Array.isArray(omr) || omr === null) {
        return "Invalid";
    }

    let { right, wrong, skip } = omr;

    if ( right + wrong + skip !== 100 ) {
        return "Invalid";

    }
    let score = ( right * 1 ) - ( wrong * 0.5 );
    return Math.round(score);
          //write your code here
}


/*function signature/sample */
function gonoVote(array) {
    if ( !Array.isArray(array) ) {
        return "Invalid";
    }

    let haCount = 0;
    let naCount = 0;

    for ( let vote of array ) {
        if ( vote === "ha" ) {
            haCount++;
        }
        else if ( vote === "na" ) {
            naCount++;
        }

    }

    if ( haCount > naCount ) {
        return true;
    }
    else if ( haCount === naCount ) {
        return "equal";
    }
    else {
        return false;
    }
          //write your code here
}


/*function signature/sample */
function  analyzeText(str) {
    if (typeof str !== "string" || str.trim() === "")
    {
        return "Invalid";
    };

    const words = str.split(" ");
    let longwords = words[0] || " ";
    for(let word of  words)
        {
            if (word.length > longwords.length)
            longwords = word;
        }
    const tokenCount = str.split(" ").join("").length;
    return {longwords: longwords, token: tokenCount};
          // You have to write your code here
}