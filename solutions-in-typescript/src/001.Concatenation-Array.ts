// Time: O(N) 
// Space: O(2N)
function getConcatenation(nums: number[]): number[] {
    const ans = new Array(nums.length * 2)
    
    for(let i = 0; i < ans.length; i++){
        ans[i] = nums[i % nums.length]
    }

    return ans
};


// Time: O(N) 
// Space: O(2N)
const getConcatenation2 = (nums: number[]): number[] => {
  return [...nums, ...nums]
}