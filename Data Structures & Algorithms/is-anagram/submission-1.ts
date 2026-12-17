class Solution {
  /**
   * @param {string} s
   * @param {string} t
   * @return {boolean}
   */
  isAnagram(s: string, t: string): boolean {
    if (s.length !== t.length) return false;
    const sMap = new Map<string, number>();
    const tMap = new Map<string, number>();

    for (let i = 0; i < s.length; ++i) {
      sMap.set(s[i], (sMap.get(s[i]) || 0) + 1);
      tMap.set(t[i], (tMap.get(t[i]) || 0) + 1);
    }
    for (const x of sMap.keys()) {
      if (sMap.get(x) !== tMap.get(x)) {
        return false;
      }
    }
    for (const x of tMap.keys()) {
      if (sMap.get(x) !== tMap.get(x)) {
        return false;
      }
    }
    return true;
  }
}
