// Time: O(log(m * n))
// Space: O(1)
function searchMatrix(matrix: number[][], target: number): boolean {
  let i = 0
  let j = matrix.length - 1

  while (i <= j) {
    const midRow = Math.floor((i + j) / 2)
    let first = 0
    let last = matrix[midRow].length - 1

    if (target >= matrix[midRow][first] && target <= matrix[midRow][last]) {
      // number may be in this row
      while (first <= last) {
        const midCol = Math.floor((first + last) / 2)
        if (matrix[midRow][midCol] === target) return true
        if (matrix[midRow][midCol] > target) {
          last = midCol - 1
        } else {
          first = midCol + 1
        }
      }
      return false
    } else if (target > matrix[midRow][last]) {
      i = midRow + 1
    } else {
      j = midRow - 1
    }
  }

  return false
}
