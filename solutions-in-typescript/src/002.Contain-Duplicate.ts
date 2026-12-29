// Time: O(N)
// Space: O(N)
function containsDuplicate(nums: number[]): boolean {
    const table: Record<string, boolean> = {}

    for(const num of nums){
        if(num in table){
            return true
        }
  
        table[num] = true
    }

    return false
};

// Time: O(N)
// Space: O(N)
const containsDuplicate2 = (nums: number[]): boolean => {
  const mySet = new Set<number>()

  for(const num of nums){
    if(mySet.has(num)) return true
    mySet.add(num)
  }

  return false
}

// Time: O(N)
// Space: O(N)
const containsDuplicate3 = (nums: number[]): boolean => {
  return new Set(nums).size !== nums.length
}