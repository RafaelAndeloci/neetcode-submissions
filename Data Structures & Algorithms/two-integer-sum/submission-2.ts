class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums: number[], target: number): number[] {
          let m: Map<number, number> = new Map()
  for (let i = 0; i < nums.length; i++) {
    let v = m.get(nums[i])
    if (v !== undefined) {
      return [v, i]
    } else {
      m.set(target - nums[i], i)
    }
  }
  return []
    }
}
