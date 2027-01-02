/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function(s) {
    let str = s.split('')
    let num=[]
    for (let n of str) {
        if (n >= "0" && n <= "9") {
            num.push(Number(n));
        }
    }
    let u = [...new Set(num)]
    u.sort((a, b) => b - a)
    return u.length >= 2 ? u[1] : -1;
};