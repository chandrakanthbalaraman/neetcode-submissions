class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const groupMap = new Map();
        for (let str of strs) {
            const groupName = str.split('').sort().join('');
            if (groupMap.has(groupName)) {
                groupMap.get(groupName).push(str);
            } else {
                groupMap.set(groupName, [str]);
            }
        }
        return Array.from(groupMap.values());
    }
}
