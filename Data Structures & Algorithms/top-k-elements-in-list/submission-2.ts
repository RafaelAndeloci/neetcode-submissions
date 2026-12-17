class Solution {
  /**
   * @param {number[]} nums
   * @param {number} k
   * @return {number[]}
   */
  topKFrequent(nums: number[], k: number): number[] {
    const bucket: number[][] = Array.from({ length: nums.length + 1 }, () => []);
    const frequencies = new Map<number, number>();

    for (const n of nums) {
      frequencies.set(n, (frequencies.get(n) || 0) + 1);
    }
    for (const k of frequencies.keys()) {
      var occur = frequencies.get(k);
      if (occur) {
        bucket[occur].push(k);
      }
    }

    const res: number[] = [];
    for (let i = bucket.length - 1; i >= 0; --i) {
      for (const value of bucket[i]) {
        res.push(value);
        if (res.length === k) return res;
      }
    }
    return res;
  }
}
