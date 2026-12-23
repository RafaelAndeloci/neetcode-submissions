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
      var current: Node | null = head;
      while(current!==null) {
        var copy = new Node(current.val);
        nodesMap.set(current, copy);
        current = current.next;
      }

      current = head;
      while(current!==null) {
        const copy = nodesMap.get(current);
        copy.next = nodesMap.get(current.next) || null;
        copy.random = nodesMap.get(current.random) || null;
        current = current.next;
      }

      return nodesMap.get(head)!;
    }
}
