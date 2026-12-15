class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const numsCounter = new Map();
        for(let num of nums) {
            numsCounter.set(num, (numsCounter.get(num) || 0) + 1)
        }
        const entriesArr = Array.from(numsCounter.entries());

        entriesArr.sort((a, b) => b[1] - a[1]);

        return entriesArr.splice(0, k).map(entry => entry[0])
    }
}
