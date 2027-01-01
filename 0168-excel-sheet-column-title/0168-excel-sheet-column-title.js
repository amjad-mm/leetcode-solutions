/**
 * @param {number} columnNumber
 * @return {string}
 */
var convertToTitle = function(columnNumber) {
    let s = "";
    const n = columnNumber;
    if (n === 0) return s;
    if (n % 26 === 0) s += "Z";
    else s += String.fromCharCode(n % 26 + 65 - 1);
    return convertToTitle(Math.floor((n - 1) / 26)) + s;
};