// Time: O(N) 
// Space: O(N)
// bucket sort
function topKFrequent(nums: number[], k: number): number[] {
    const count: Record<string, number> = {}
    const ans: number[] = []
    const bucket: number[][] =  Array.from({length: nums.length + 1 }, () => [])

    for(const num of nums){
        count[num] = (count[num] || 0) + 1
    }

    for(const key in count){
      const index = count[key]
      bucket[index].push(+key)
    }

    for(let i = bucket.length - 1; i >= 0; i--){
        for(const num of bucket[i]){
            ans.push(num)
        }

        if(ans.length === k) break
    }

    return ans
};

const nums = [1,2,1,2,1,2,3,1,3,2]
const k = 2

console.log(topKFrequent(nums, k))