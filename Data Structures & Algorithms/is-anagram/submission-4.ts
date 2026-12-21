class Solution {
  /**
   * @param {string} s
   * @param {string} t
   * @return {boolean}
   */
  isAnagram(s: string, t: string): boolean {
    if (s.length !== t.length) return false;
    const sCount: number[] = Array.from({length: s.length}, () => 0)
    const tCount: number[] = Array.from({length: t.length}, () => 0)

    for(let i=0;i<s.length;++i) {
      sCount[s.charCodeAt(i) - "a".charCodeAt(0)]++;
      tCount[t.charCodeAt(i) - "a".charCodeAt(0)]++;
    }

    return sCount.toString() === tCount.toString();
  }
}
