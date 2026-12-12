class Solution {
  /**
   * @param {number[]} nums
   * @param {number} k
   * @return {number[]}
   */
  topKFrequent(nums: number[], k: number): number[] {
    const q: { [key: number]: number } = {};
    const bucket: number[][] = Array.from({ length: nums.length + 1 }, () => []);

    for (const num of nums) {
      q[num] = (q[num] || 0) + 1;
    }
    // q = {1: 1, 2: 3, 3: 3}

    for (const c in q) {
      bucket[q[c]].push(parseInt(c));
    }
    // bucket = [[], [1], [2], [3]]

    const res: number[] = [];

    for (let i = bucket.length - 1; i >= 0; i--) {
      for (const n of bucket[i]) {
        res.push(n);
        if (res.length === k) return res;
      }
    }

    return res;
  }
}
