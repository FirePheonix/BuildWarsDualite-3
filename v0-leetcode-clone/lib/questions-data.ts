// Simple mock dataset for the demo app
export type Difficulty = "Easy" | "Medium" | "Hard"

export type Question = {
  id: string
  title: string
  difficulty: Difficulty
  acceptance: number // 0..1
  tags: string[]
  description: string
  examples: { input: string; output: string; explanation?: string }[]
  constraints: string[]
}

export const questions: Question[] = [
  {
    id: "two-sum",
    title: "Two Sum",
    difficulty: "Easy",
    acceptance: 0.48,
    tags: ["Array", "Hash Table"],
    description:
      "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.",
    examples: [
      { input: "nums = [2,7,11,15], target = 9", output: "[0,1]" },
      { input: "nums = [3,2,4], target = 6", output: "[1,2]" },
    ],
    constraints: ["2 <= nums.length <= 10^4", "-10^9 <= nums[i] <= 10^9", "-10^9 <= target <= 10^9"],
  },
  {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    difficulty: "Easy",
    acceptance: 0.44,
    tags: ["Stack", "String"],
    description:
      "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
    examples: [
      { input: 's = "()"', output: "true" },
      { input: 's = "()[]{}"', output: "true" },
      { input: 's = "(]"', output: "false" },
    ],
    constraints: ["1 <= s.length <= 10^4"],
  },
  {
    id: "merge-two-sorted-lists",
    title: "Merge Two Sorted Lists",
    difficulty: "Easy",
    acceptance: 0.57,
    tags: ["Linked List", "Recursion"],
    description: "Merge two sorted linked lists and return it as a new sorted list.",
    examples: [{ input: "l1 = [1,2,4], l2 = [1,3,4]", output: "[1,1,2,3,4,4]" }],
    constraints: [],
  },
  {
    id: "binary-tree-level-order",
    title: "Binary Tree Level Order Traversal",
    difficulty: "Medium",
    acceptance: 0.55,
    tags: ["Tree", "BFS"],
    description: "Given the root of a binary tree, return the level order traversal of its nodes' values.",
    examples: [{ input: "root = [3,9,20,null,15,7]", output: "[[3],[9,20],[15,7]]" }],
    constraints: [],
  },
  {
    id: "lru-cache",
    title: "LRU Cache",
    difficulty: "Hard",
    acceptance: 0.45,
    tags: ["Design", "Hash Table", "Linked List"],
    description: "Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.",
    examples: [
      {
        input: "LRUCache(2); put(1,1); put(2,2); get(1) -> 1; put(3,3); get(2) -> -1",
        output: "As described",
      },
    ],
    constraints: [],
  },
  {
    id: "word-break",
    title: "Word Break",
    difficulty: "Medium",
    acceptance: 0.49,
    tags: ["DP", "String"],
    description:
      "Given a string s and a dictionary of strings wordDict, return true if s can be segmented into a space-separated sequence of one or more dictionary words.",
    examples: [{ input: 's = "leetcode", wordDict = ["leet","code"]', output: "true" }],
    constraints: [],
  },
]
