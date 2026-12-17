class Solution {
  /**
   * @param {number[]} nums
   * @param {number} target
   * @return {number}
   */
  search(nums: number[], target: number): number {
    var res = -1;

    let middle = nums.length % 2 === 0 ? nums.length / 2 - 1 : Math.floor(nums.length / 2);
    let left = 0,
      right = nums.length - 1;

    while (true) {
      // not found
      if (left === right) {
        if (nums[left] === target) {
          res = left;
        }
        break;
      }

      if (nums[middle] === target) {
        res = middle;
        break;
      } else if (nums[middle] < target) {
        left = middle + 1;
        middle += right - left;
      } else {
        right = middle - 1;
        middle -= right - left;
      }
    }

    return res;
  }
}
