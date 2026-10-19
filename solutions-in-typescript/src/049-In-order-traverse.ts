class TreeNode {
  val: number
  left: TreeNode | null
  right: TreeNode | null
  constructor(val?: number, left?: TreeNode | null, right?: TreeNode | null) {
    this.val = val === undefined ? 0 : val
    this.left = left === undefined ? null : left
    this.right = right === undefined ? null : right
  }
}

// Time: O(N)
// Space: O(N)
function inorderTraversal(root: TreeNode | null): number[] {
  const arr: number[] = []

  const traverse = (node: TreeNode | null) => {
    if (!node) return

    traverse(node.left)
    arr.push(node.val)
    traverse(node.right)
  }

  traverse(root)

  return arr
}
