class Solution {
  /**
   * @param {number[]} nums
   * @param {number} target
   * @return {number[]}
   */
  twoSum(nums: number[], target: number): number[] {
    const numsMap = new Map<number, number>();
    const res: number[] = []
    for(let i=0;i<nums.length;++i) {
      const found = numsMap.get(nums[i]);
      if(found !== undefined) {
        return [found, i]
      }
      numsMap.set(target-nums[i], i);
    }
    return res;
  }
}
