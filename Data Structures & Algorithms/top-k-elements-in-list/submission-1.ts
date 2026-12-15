class Solution {
  /**
   * @param {number[]} nums
   * @param {number} k
   * @return {number[]}
   */
  topKFrequent(nums: number[], k: number): number[] {
  var occur: { [key: number]: number } = {};
  var frequencies: number[][] = Array.from({ length: nums.length + 1 }, () => []);

  for (const n of nums) {
    occur[n] = (occur[n] || 0) + 1;
  }

  for (const k in occur) {
    frequencies[occur[k]].push(parseInt(k));
  }

  var res: number[] = [];
  for (let i = frequencies.length - 1; i >= 0; i--) {
    for (const n of frequencies[i]) {
      res.push(n)
      if (res.length === k) {
        return res;
      }
    }
  }
  return res;
  }
}
