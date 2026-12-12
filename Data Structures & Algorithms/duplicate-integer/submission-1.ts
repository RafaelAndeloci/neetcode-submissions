class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums: number[]): boolean {
        const map = new Map<number, number>()
  
        for(let i=0;i<nums.length;i++) {
            map.set(nums[i], map.get(nums[i]) + 1 || 1)
        }
        return map.size < nums.length
    }
}
