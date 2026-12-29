// Time: O(N)
// Space: O(N)
function isAnagram(s: string, t: string): boolean {
    if(s.length !== t.length) return false

    const table: Record<string, number> = {}

    for(const char of s){
        table[char] = (table[char] || 0) + 1
    }

    for(const char of t){
        if(!table[char]) return false
        table[char] -= 1
    }

    return true
};

// Time: O(N(log(n))
// Space: O(N)
const isAnagram2 = (s: string, t: string): boolean => {
  return [...s].sort().join("") === [...t].sort().join("")
}