// Time: O(n * k) where n is the length of array and k is th length of each element in the array
// Space: O(n * k) where n is the length of array and k is th length of each element
function groupAnagrams(strs: string[]): string[][] {
    const map: Record<string, string[]> = {}

    for(const myString of strs){
        const code = convertCharToCode(myString)

        if(!(code in map)){
            map[code] = []
        }

        map[code].push(myString)
    }

    return Object.values(map)
};

const convertCharToCode = (str: string): string => {
    const bucket = new Array(26).fill(0)

    for(const char of str){
        const index = char.charCodeAt(0) - 97
        bucket[index]++
    }

    return bucket.join('#')
}
