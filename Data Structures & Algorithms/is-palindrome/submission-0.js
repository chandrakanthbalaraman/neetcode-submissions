class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let str = "";
        for (let c of s) {
            if (this.isAlphaNumeric(c)) {
                str += c.toLowerCase();
            }
        }
        return str === str.split("").reverse().join("");
    }

    isAlphaNumeric(c) {
        return /^[a-z0-9]+$/i.test(c);
    }
}
