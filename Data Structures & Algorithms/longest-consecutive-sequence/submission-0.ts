class Solution {
  /**
   * @param {number[]} nums
   * @return {number}
   */
  longestConsecutive(nums: number[]): number {
    const numsMap = new Map<number, number>(nums.map((n, i) => [n, i]));
    let longest: number = 0;
    for (const num of nums) {
      var found = numsMap.get(num - 1);
      if (found === undefined) {
        var length = 0;
        while (numsMap.get(num + length) !== undefined) {
          length++;
        }
        longest = Math.max(length, longest);
      }
    }

    return longest;
  }
}
