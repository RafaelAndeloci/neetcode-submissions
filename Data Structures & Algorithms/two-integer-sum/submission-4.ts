class Solution {
  /**
   * @param {number[]} nums
   * @param {number} target
   * @return {number[]}
   */
  twoSum(nums: number[], target: number): number[] {
    const numberMap = new Map<number, number>();
    const res: number[] = [];
    for (let i = 0; i < nums.length; ++i) {
      var found = numberMap.get(nums[i]);
      if (found !== undefined) {
        return [found, i];
      }
      numberMap.set(target - nums[i], i);
    }
    return res;
  }
}
