class Solution {
  /**
   * @param {number[]} nums
   * @return {number[]}
   */
  productExceptSelf(nums: number[]): number[] {
    let result: number[] = Array.from({ length: nums.length }, () => 1);

    let prefix = 1;
    for (let i = 0; i < nums.length; i++) {
      result[i] *= prefix;
      prefix *= nums[i];
    }

    let sufix = 1;
    for (let i = nums.length - 1; i >= 0; i--) {
      result[i] *= sufix;
      sufix *= nums[i];
    }

    return result;
  }
}
