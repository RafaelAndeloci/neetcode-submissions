/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
  /**
   * @param {ListNode} head
   * @return {ListNode}
   */
  reverseList(head: ListNode | null): ListNode | null {
    function reverse(current: ListNode | null, prev: ListNode | null) {
      if (!current) {
        return prev;
      }
      var aux = current.next;
      current!.next = prev;
      prev = current;
      current = aux;
      return reverse(current, prev);
    }

    return reverse(head, null);
  }
}
