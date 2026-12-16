class Solution {
  private stringSeparator = "@";
  /**
   * @param {string[]} strs
   * @return {string}
   */
  encode(strs: string[]): string {
    var encoded = "";
    for (let i = 0; i < strs.length; ++i) {
      var l = strs[i].length.toString();
      encoded += l + this.stringSeparator + strs[i];
    }
    return encoded;
  }

  // 5@hello5@world
  /**
   * @param {string} str
   * @returns {string[]}
   */
  decode(str: string): string[] {
    var res: string[] = [];
    var i = 0;
    while (i < str.length) {
      var j = i;
      while (str[j] !== this.stringSeparator) {
        j++;
      }
      var length = Number(str.substring(i, j));
      i = j + 1;
      j = length + i;
      var word = str.substring(i, j);
      res.push(word);
      i = j;
    }

    return res;
  }
}
