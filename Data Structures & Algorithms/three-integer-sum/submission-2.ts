class Solution {
  /**
   * @param {number[]} nums
   * @return {number[][]}
   */
  threeSum(nums: number[]): number[][] {
    const target = 0;
    const result: number[][] = [];
    nums.sort((a, b) => a - b);

    for (let i = 0; i < nums.length; i++) {
      if (i > target && nums[i] == nums[i - 1]) continue;

      var left = i + 1;
      var right = nums.length - 1;
      while (left < right) {
        var threeSum = nums[i] + nums[left] + nums[right];

        if (threeSum > target) {
          right--;
        } else if (threeSum < target) {
          left++;
        } else {
          result.push([nums[i], nums[left], nums[right]]);
          left++;
          while (nums[left] === nums[left - 1] && left < right) {
            left++;
          }
        }
      }
    }
    return result;
  }
}
