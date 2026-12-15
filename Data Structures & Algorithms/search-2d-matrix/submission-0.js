class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix, target) {
        let top = 0;
        let bottom = matrix.length - 1;
        while (top <= bottom) {
            const rowIndex = Math.floor((top + bottom) / 2);
            if (target > matrix[rowIndex].at(-1)) {
                top = rowIndex + 1;
            } else if (target < matrix[rowIndex].at(0)) {
                bottom = rowIndex - 1;
            } else {
                break;
            }
        }

        if (!(top <= bottom)) {
            return false;
        }

        const rowIndex = Math.floor((top + bottom) / 2);
        let left = 0;
        let right = matrix[rowIndex].length - 1;
        while (left <= right) {
            let middleIndex = Math.floor((left + right) / 2);
            if (matrix[rowIndex][middleIndex] === target) {
                return true;
            } else if (matrix[rowIndex][middleIndex] < target) {
                left = middleIndex + 1;
            } else if (matrix[rowIndex][middleIndex] > target) {
                right = middleIndex - 1;
            }
        }

        return false;
    }
}
