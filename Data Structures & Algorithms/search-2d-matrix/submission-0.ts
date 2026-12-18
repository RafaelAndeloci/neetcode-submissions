class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
      var res = false;

      for (let i=0;i<matrix.length;++i) {
        for (let j=0;j<matrix[i].length;j++) {
          if(matrix[i][j] === target) {
            res = true
          }
        }
      }

      return res;
    }
}
