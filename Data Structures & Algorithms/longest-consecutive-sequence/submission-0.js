class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        const numSet = new Set(nums);
        let maxLength = 0;
        for (let num of nums) {
            if (numSet.has(num - 1)) continue;

            let currentLength = 0;
            let numVal = num;
            while (numSet.has(numVal)) {
                currentLength += 1;
                numVal += 1;
            }
            maxLength = Math.max(maxLength, currentLength);
        }
        return maxLength;
    }
}
