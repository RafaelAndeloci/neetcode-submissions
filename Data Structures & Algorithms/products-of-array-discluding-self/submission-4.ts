class Solution {
  /**
   * @param {number[]} nums
   * @return {number[]}
   */
  productExceptSelf(nums: number[]): number[] {
    var res = Array.from({ length: nums.length }, () => 1);

    var sufix = 1;
    for (let i = 0; i < nums.length; i++) {
      res[i] = sufix;
      sufix *= nums[i];
    }
    var prefix = 1;
    for (let i = nums.length - 1; i >= 0; i--) {
      res[i] *= prefix;
      prefix *= nums[i];
    }
    return res;
  }
}
