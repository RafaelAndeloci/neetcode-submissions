class Solution {
  /**
   * @param {string} s
   * @return {boolean}
   */
  isValid(s: string): boolean {
    const parenthesesMap = { ")": "(", "]": "[", "}": "{" };
    const stack: string[] = [];

    for (let i = 0; i < s.length; i++) {
      if (Object.keys(parenthesesMap).includes(s[i])) {
        if (stack.length > 0 && stack[stack.length - 1] === parenthesesMap[s[i]]) {
          stack.pop();
        } else {
          return false;
        }
      } else {
        stack.push(s[i]);
      }
    }

    return stack.length === 0;
  }
}
