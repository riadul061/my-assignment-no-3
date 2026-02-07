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

// console.log(finalScore({ right: 67, wrong: 23, skip: 10 }));


