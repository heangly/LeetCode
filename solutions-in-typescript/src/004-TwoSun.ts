// Time: O(N)
// Space: O(N)
function twoSum(nums: number[], target: number): number[] {
    const table: Record<string, number> = {}

    for(let i = 0; i < nums.length; i++){
        const diff = target - nums[i]

        if(diff in table){
            return [table[diff], i]
        }

        table[nums[i]] = i
    }   

    return [-1, -1]
};