class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
         let n = nums.length;
        let result = new Array(n);
        let prefix = new Array(n);
        let postFix = new Array(n);

        prefix[0] = 1;
        postFix[n - 1] = 1;
        for(let i = 1; i < n; i++) {
            prefix[i] = nums[i - 1] * prefix[i - 1];
        }
        for(let i = n - 2; i >= 0; i--) {
            postFix[i] = nums[i+1] * postFix[i + 1];
        }
        for(let i = 0; i < n; i++) {
            result[i] = prefix[i] * postFix[i];
        }
        return result;
    }
}
