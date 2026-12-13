class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers: number[], target: number): number[] {
        var left = 0;
        var right = numbers.length - 1;
        var result: number[] = [];
        
        while(left < right) {
            if(numbers[left] + numbers[right] > target) {
                right--;
            } else if(numbers[left] + numbers[right] < target) {
                left++;
            } else {
                result.push(left+1, right+1)
                return result
            }
        }

        return result;
    }
}
