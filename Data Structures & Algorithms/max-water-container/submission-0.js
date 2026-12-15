class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let ans = -1;
        let left = 0;
        let right = heights.length - 1;
        while (left < right) {
            const width = right - left;
            const minHeight = Math.min(heights[left], heights[right]);
            const currentStoredWater = minHeight * width;
            ans = Math.max(currentStoredWater, ans);
            if (minHeight === heights[left]) {
                left++;
            } else {
                right--;
            }
        }
        return ans;
    }
}
