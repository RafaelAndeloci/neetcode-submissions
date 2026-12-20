class Solution {
  /**
   * @param {number[]} nums
   * @param {number} k
   * @return {number[]}
   */
  topKFrequent(nums: number[], k: number): number[] {
    const frequencies: { [k: number]: number } = {};
    const bucket: number[][] = Array.from({ length: nums.length + 1 }, () => []);

    for (const n of nums) {
      frequencies[n] = (frequencies[n] || 0) + 1;
    }
    for (const k in frequencies) {
      bucket[frequencies[k]].push(parseInt(k));
    }

    const res: number[] = [];
    for (let i = bucket.length - 1; i >= 0; --i) {
      for (const num of bucket[i]) {
        res.push(num);
        if (res.length === k) {
          return res;
        }
      }
    }
    return res;
  }
}
