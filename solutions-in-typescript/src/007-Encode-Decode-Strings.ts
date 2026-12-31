// Time: O(N)
// Space: O(N)

class Solution {
  encode(strs: string[]): string{ 
    const arr: string[] = []

    for(const str of strs){
      arr.push(`${str.length}#${str}`)
    }

    return arr.join('')
  }

  decode(str: string): string[]{
    const arr: string[] = []
    let i = 0

    while(i < str.length){
      // Find the delimiter
      const delimiter = str.indexOf('#', i)

      // Read the length
      const len = Number(str.substring(i, delimiter))

      // Extract original string
      const start = delimiter + 1
      const end = start + len
      const word = str.substring(start, end + 1)

      arr.push(word)
      i = end + 1
    }


    return arr
  }
}