class Solution {
  /**
   * @param {string[]} strs
   * @return {string[][]}
   */
  groupAnagrams(strs: string[]): string[][] {
    // create a map of [charactersTable]: [anagram words]
    var anagrams = new Map<string, string[]>();

    for (let i = 0; i < strs.length; i++) {
      // for each word in strs, create a charactersTable and put them into the anagrams;
      var charactersTable = Array.from({ length: 26 }, () => "0");
      var word = strs[i];
      for (let j = 0; j < word.length; j++) {
        var char = word[j];
        // get current char code. Ex: a=0,b=1,c=2...;
        var charCodeIndex = char.charCodeAt(0) - "a".charCodeAt(0);
        charactersTable[charCodeIndex] = (Number(charactersTable[charCodeIndex]) + 1).toString();
      }
      // since you cannot access map keys with arrays, transfor it into a string
      // ex: 1#1#0#1 -> 'bad'
      const key = charactersTable.join("#");
      var found = anagrams.get(key) || [];
      found.push(word);
      anagrams.set(key, found);
    }

    var result: string[][] = [];
    for (var groups of anagrams.values()) {
      result.push(groups);
    }
    return result;
  }
}
