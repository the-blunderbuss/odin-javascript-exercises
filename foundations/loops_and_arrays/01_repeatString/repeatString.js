const repeatString = function(string, number) {
    let repeatedString = "";
    if (number < 0) return "ERROR";
    for(let index = 1; index <= number; index++) {
        repeatedString += string;
    }
    return repeatedString;
};

// Do not edit below this line
module.exports = repeatString;
