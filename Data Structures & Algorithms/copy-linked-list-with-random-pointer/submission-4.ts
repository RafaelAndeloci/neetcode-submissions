// class Node {
//   constructor(val, next = null, random = null) {
//       this.val = val;
//       this.next = next;
//       this.random = random;
//   }
// }

class Solution {
    /**
     * @param {Node} head
     * @return {Node}
     */
    copyRandomList(head: Node | null): Node {
      if(!head) return head
      const nodesMap = new Map<Node, Node>();
      var current = head;
      while(current) {
        var copy = new Node(current.val);
        nodesMap.set(current, copy);
        current = current.next || null;
      }

      current = head;
      while(current) {
        const copy = nodesMap.get(current);
        copy.next = nodesMap.get(current.next) || null;
        copy.random = nodesMap.get(current.random)
        current = current.next || null;
      }

      return nodesMap.get(head);
    }
}
