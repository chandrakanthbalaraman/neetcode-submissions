class Solution:
    def hasDuplicate(self, nums: List[int]) -> bool:
        seen = set()
        for r in nums:
            if r in seen:
                return True
            seen.add(r)
        return False;

        