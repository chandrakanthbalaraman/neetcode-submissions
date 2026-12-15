class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        return nums.filter((num, index) => nums.indexOf(num) !== index).length > 0
    }
}
