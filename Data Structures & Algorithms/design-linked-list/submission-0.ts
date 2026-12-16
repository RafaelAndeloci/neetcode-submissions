class ListNode {
  val: number;
  next?: ListNode;
  prev?: ListNode;

  constructor(val: number = 0, next?: ListNode, prev?: ListNode) {
    this.val = val;
    this.next = next;
    this.prev = prev;
  }
}

class MyLinkedList {
  // first element
  private head: ListNode;
  // last element
  private tail: ListNode;
  private size: number;

  constructor() {
    this.head = new ListNode(0);
    this.tail = new ListNode(0);
    this.head.next = this.tail;
    this.tail.prev = this.head;
    this.size = 0;
  }

  /**
    * @param {number} index
    * @return {number}
    */
  getPrev(index: number): ListNode {
    let cur: ListNode;
    if (index <= this.size / 2) {
      cur = this.head;
      for (let i = 0; i < index; i++) cur = cur.next!;
    } else {
      cur = this.tail;
      for (let i = 0; i < this.size - index + 1; i++) cur = cur.prev!;
    }

    return cur;
  }

  /**
   * @param {number} index
   * @return {number}
   */
  get(index: number): number {
    if (index >= this.size) {
      return -1;
    }
    return this.getPrev(index).next!.val;
  }

  /**
   * @param {number} val
   * @return {void}
   */
  addAtHead(val: number): void {
    this.addAtIndex(0, val);
  }

  /**
   * @param {number} val
   * @return {void}
   */
  addAtTail(val: number): void {
    this.addAtIndex(this.size, val);
  }

  /**
   * @param {number} index
   * @param {number} val
   * @return {void}
   */
  addAtIndex(index: number, val: number): void {
    if (index > this.size) return;
    var newNode = new ListNode(val);
    var prev = this.getPrev(index);
    var next = prev.next!;

    prev.next = newNode;
    newNode.prev = prev;
    newNode.next = next;
    next.prev = newNode;

    this.size++;
  }

  /**
   * @param {number} index
   * @return {void}
   */
  deleteAtIndex(index: number): void {
    if (index >= this.size) return;
    var prev = this.getPrev(index);
    var cur = prev.next!;
    const next = cur.next!;

    prev.next = next;
    next.prev = prev;

    this.size--;
  }
}

/**
 * Your MyLinkedList object will be instantiated and called as such:
 * var obj = new MyLinkedList()
 * var param_1 = obj.get(index)
 * obj.addAtHead(val)
 * obj.addAtTail(val)
 * obj.addAtIndex(index,val)
 * obj.deleteAtIndex(index)
 */
