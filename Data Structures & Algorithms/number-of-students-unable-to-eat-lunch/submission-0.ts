class Solution {
  /**
   * @param {number[]} students
   * @param {number[]} sandwiches
   * @return {number}
   */
  countStudents(students: number[], sandwiches: number[]): number {
    const c = [0, 0];
    for (const s of students) c[s]++;

    let remaining = students.length;
    for (const s of sandwiches) {
      if (c[s] === 0) break;
      c[s]--;
      remaining--;
    }

    return remaining;
  }
}
