const reverseString = function(string) {
    const reversedString = [];
    for(index = 0; index < string.length; index++) {
        reversedString.unshift(string[index]);
    }
    return reversedString.join('');
};

// Do not edit below this line
module.exports = reverseString;
