class ListNode {
  val: number;
  next?: ListNode;

  constructor(val: number) {
    this.val = val;
  }
}

class MyStack {
  private current: ListNode;
  private size = 0;

  constructor() {
    this.current = new ListNode(0);
  }

  /**
   * @param {number} x
   * @return {void}
   */
  push(x: number): void {
    var newNode = new ListNode(x);
    newNode.next = this.current;
    this.current = newNode;
    this.size++;
  }

  /**
   * @return {number}
   */
  pop(): number {
    const val = this.current.val;
    this.current = this.current.next!;
    this.size--;
    return val;
  }

  /**
   * @return {number}
   */
  top(): number {
    return this.current.val;
  }

  /**
   * @return {boolean}
   */
  empty(): boolean {
    console.log(this.size)
    return this.size === 0;
  }
}
/**
 * Your MyStack object will be instantiated and called as such:
 * var obj = new MyStack()
 * obj.push(x)
 * var param_2 = obj.pop()
 * var param_3 = obj.top()
 * var param_4 = obj.empty()
 */
