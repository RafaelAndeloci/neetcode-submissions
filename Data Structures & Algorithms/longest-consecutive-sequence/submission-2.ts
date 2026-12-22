class Solution {
  /**
   * @param {number[]} nums
   * @return {number}
   */
  longestConsecutive(nums: number[]): number {
    // convert nums to map
    const numsMap = new Map(nums.map((n, i) => [n, i]));

    var longest = 0;
    // iterate over the numbers and see if it is the start of a sequence
    // we can do that by verifying if the n - 1 is on the map
    for (const num of nums) {
      var found = numsMap.get(num - 1);
      // if not found then the current number is the start of the sequence
      if (found === undefined) {
        var length = 0;
        // adding+1 to the length until the sequence is over
        while (numsMap.get(length + num) !== undefined) {
          length++;
        }

        //finally we can update the longest variable with the maximum of length and the longest itself
        longest = Math.max(longest, length);
      }
    }

    return longest;
  }
}
