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

// console.log(gonoVote("ha, na"));
