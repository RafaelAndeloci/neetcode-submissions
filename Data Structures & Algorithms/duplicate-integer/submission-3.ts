class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const numbersMap = new Map<number, number>();

        for (let i = 0; i < nums.length; ++i) {
            numbersMap.set(nums[i], (numbersMap.get(nums[i]) || 0) + 1);
        }
        return numbersMap.size !== nums.length;
    }
}
