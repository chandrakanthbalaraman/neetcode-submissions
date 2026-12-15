class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        nums = nums.sort((a, b) => a - b);
        const result = [];
        const map = new Map();
        for (let i = 0; i < nums.length; i++) {
            map.set(nums[i], i);
        }

        const usedSet = new Set();

        for (let i = 0; i < nums.length; i++) {
            for (let j = i + 1; j < nums.length; j++) {
                const currSum = nums[i] + nums[j];

                if (map.get(-1 * currSum)) {
                    const k = map.get(-1 * currSum);

                    if (
                        !usedSet.has(`${nums[i]}:${nums[j]}:${nums[k]}`) &&
                        k > i &&
                        k > j
                    ) {
                        result.push([nums[i], nums[j], nums[k]]);
                        usedSet.add(`${nums[i]}:${nums[j]}:${nums[k]}`);
                    }
                }
            }
        }
        return result;
    }
}
