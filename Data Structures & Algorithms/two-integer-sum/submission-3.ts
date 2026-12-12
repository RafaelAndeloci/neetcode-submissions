class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
        const m = new Map<number, number>()

        for (let i = 0; i < nums.length; i++) {
            var found = m.get(nums[i]);
            if (found !== undefined) {
                return [found, i]
            } else {
                m.set(target-nums[i], i)
            }
        }

        return []
    }
}
