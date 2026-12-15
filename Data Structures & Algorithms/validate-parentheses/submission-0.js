class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
         const paranthesisMap = new Map([
            [")", "("],
            ["]", "["],
            ["}", "{"],
        ]);
        const matchArr = [];
        for (let c of s) {
            if (paranthesisMap.has(c)) {
                if (
                    matchArr.length > 0 &&
                    matchArr[matchArr.length - 1] === paranthesisMap.get(c)
                ) {
                    matchArr.pop();
                } else {
                    return false;
                }
            } else {
                matchArr.push(c);
            }
        }
        return matchArr.length === 0;
    }
}
