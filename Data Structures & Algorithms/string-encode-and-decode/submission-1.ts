class Solution {
  private stringSeparator = "~";
  /**
   * @param {string[]} strs
   * @return {string}
   */
  encode(strs: string[]): string {
    var encoded = "";
    for (let i = 0; i < strs.length; ++i) {
      var l = strs[i].length;
      encoded += l.toString() + this.stringSeparator + strs[i];
    }
    // "25~hello5~world"
    return encoded;
  }

  /**
   * @param {string} str
   * @returns {string[]}
   */
  decode(str: string): string[] {
    var res: string[] = [];
    let i = 0;
    while (i < str.length) {
      var j = i;
      while (str[j] !== this.stringSeparator) {
        j++;
      }
      var length = Number(str.substring(i, j));
      i = j + 1;
      j = i + length;
      var word: string = str.substring(i, j);
      res.push(word);
      i = j;
    }

    return res;
  }
}
