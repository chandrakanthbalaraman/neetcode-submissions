class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        return strs.map((str) => `${str.length}#${str}`).join('');
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const result = [];
        for (let i =0; i < str.length;) {
            let j = i;
            while (str[j] !== '#') {
                j++;
            }
            const length = parseInt(str.slice(i, j), 10);
            i = j + 1; // Move past the '#'
            j = i + length; // Calculate the end of the string
            result.push(str.slice(i, j));
            i = j; // Move to the next encoded string
        }
        return result;
    }
}
