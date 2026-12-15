class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const n = 9;
        const rowSet = new Array(n).fill().map((item) => new Set());
        const colSet = new Array(n).fill().map((item) => new Set());
        const boxSet = new Array(n).fill().map((item) => new Set());

        for (let r = 0; r < n; r++) {
            for (let c = 0; c < n; c++) {
                const val = board[r][c];
                if (val === ".") continue;

                const boxIndex = Math.floor(r / 3) * 3 + Math.floor(c / 3);
                if (
                    rowSet[r].has(val) ||
                    colSet[c].has(val) ||
                    boxSet[boxIndex].has(val)
                ) {
                    return false;
                }
                rowSet[r].add(val);
                colSet[c].add(val);
                boxSet[boxIndex].add(val);
            }
        }
        return true;
    }
}
