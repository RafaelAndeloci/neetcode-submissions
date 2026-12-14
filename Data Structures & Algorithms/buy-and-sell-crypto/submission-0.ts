class Solution {
  /**
   * @param {number[]} prices
   * @return {number}
   */
  maxProfit(prices: number[]): number {
    var res = 0;
    if (prices.length < 2) return res;

    var left = 0;
    var right = 0;

    while (right < prices.length) {
      if (prices[right] < prices[left]) {
        left = right;
      }
      res = Math.max(res, prices[right] - prices[left]);
      right++;
    }

    return res;
  }
}
