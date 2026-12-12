class Solution {
  /**
   * @param {string[]} strs
   * @return {string[][]}
   */
  groupAnagrams(strs: string[]): string[][] {
    const res: string[][] = [];
    const charMap = new Map<string, string[]>();

    for (let i = 0; i < strs.length; i++) {
      const alphabet: number[] = Array(26).fill(0);
      const word = strs[i];
      for (let j = 0; j < word.length; j++) {
        const c = word[j];
        const cCodeIndex = c.charCodeAt(0) - "a".charCodeAt(0); // a = 0, b = 1 ...
        alphabet[cCodeIndex] += 1;
      }
      const key = alphabet.join('#');
      const x = charMap.get(key) || [];
      x.push(word);
      charMap.set(key, x);
    }

    for (const y of charMap.values()) {
      res.push(y);
    }
    return res;
  }
}
