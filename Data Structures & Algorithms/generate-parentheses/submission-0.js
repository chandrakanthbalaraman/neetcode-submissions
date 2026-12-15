class Solution {
    /**
     * @param {number} n
     * @return {string[]}
     */
    generateParenthesis(n) {
        const result = [];

        function backTrackParanthesis(openCount, closeCount, n, currentStr) {
            if (openCount === n && closeCount === n) {
                result.push(currentStr);
                return;
            }
            if (openCount < n) {
                backTrackParanthesis(
                    openCount + 1,
                    closeCount,
                    n,
                    currentStr + "(",
                );
            }

            if (closeCount < openCount) {
                backTrackParanthesis(
                    openCount,
                    closeCount + 1,
                    n,
                    currentStr + ")",
                );
            }
        }

        backTrackParanthesis(0, 0, n, "");
        return result;
    }
}
