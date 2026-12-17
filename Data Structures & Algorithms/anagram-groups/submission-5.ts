class Solution {
  /**
   * @param {string[]} strs
   * @return {string[][]}
   */
  groupAnagrams(strs: string[]): string[][] {
    // Ex: "1#0#1#0...#1#0...#0": ["act", "cat"]
    const anagramsMap = new Map<string, string[]>();
    for (let i = 0; i < strs.length; ++i) {
      const charTable = Array.from({ length: 26 }, () => 0);
      const word = strs[i];
      for (let j = 0; j < word.length; ++j) {
        // ex: a -> 0, b -> 1, ...
        const charAtIndex = word[j].charCodeAt(0) - "a".charCodeAt(0);
        charTable[charAtIndex] += 1;
      }
      var key = charTable.map((v) => v.toString()).join("#");
      const found = anagramsMap.get(key) || [];
      found.push(word);
      anagramsMap.set(key, found);
    }

    return Array.from(anagramsMap.values());
  }
}
