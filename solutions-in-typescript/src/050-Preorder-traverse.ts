class TreeNode2 {
  val: number
  left: TreeNode2 | null
  right: TreeNode2 | null
  constructor(val?: number, left?: TreeNode2 | null, right?: TreeNode2 | null) {
    this.val = val === undefined ? 0 : val
    this.left = left === undefined ? null : left
    this.right = right === undefined ? null : right
  }
}

// Time: O(N)
// Space: O(N)
function preorderTraversal(root: TreeNode2 | null): number[] {
    const arr: number[] = []

    const traverse = (node: TreeNode2 | null) => {
        if(!node) return
        arr.push(node.val)
        traverse(node.left)
        traverse(node.right)
    }

    traverse(root)

    return arr
}


