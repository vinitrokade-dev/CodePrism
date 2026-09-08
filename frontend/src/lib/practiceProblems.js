const practiceProblems = [
  {
    id: 1, category: "Arrays", difficulty: "Easy",
    title: "Two Sum",
    statement: "Given an array of integers `nums` and an integer `target`, return the indices of the two numbers that add up to `target`. Assume exactly one solution exists, and you may not use the same element twice.",
    examples: [
      { input: "nums = [2, 7, 11, 15], target = 9", output: "[0, 1]", explanation: "nums[0] + nums[1] == 9" },
      { input: "nums = [3, 2, 4], target = 6", output: "[1, 2]", explanation: "nums[1] + nums[2] == 6" },
    ],
    constraints: ["2 <= nums.length <= 10^4", "-10^9 <= nums[i] <= 10^9", "Only one valid answer exists"],
    functionName: "twoSum",
    starterCode: `function twoSum(nums, target) {\n  // your code here\n}`,
    testCases: [
      { input: [[2, 7, 11, 15], 9], expected: [0, 1] },
      { input: [[3, 2, 4], 6], expected: [1, 2] },
      { input: [[3, 3], 6], expected: [0, 1] },
    ],
  },
  {
    id: 2, category: "Arrays", difficulty: "Medium",
    title: "Longest Consecutive Sequence",
    statement: "Given an unsorted array of integers `nums`, return the length of the longest run of consecutive integers. Your algorithm should run in O(n) time.",
    examples: [
      { input: "nums = [100, 4, 200, 1, 3, 2]", output: "4", explanation: "The sequence is [1, 2, 3, 4]" },
      { input: "nums = [0, 3, 7, 2, 5, 8, 4, 6, 0, 1]", output: "9", explanation: "The sequence is [0..8]" },
    ],
    constraints: ["0 <= nums.length <= 10^5", "-10^9 <= nums[i] <= 10^9"],
    functionName: "longestConsecutive",
    starterCode: `function longestConsecutive(nums) {\n  // your code here\n}`,
    testCases: [
      { input: [[100, 4, 200, 1, 3, 2]], expected: 4 },
      { input: [[0, 3, 7, 2, 5, 8, 4, 6, 0, 1]], expected: 9 },
      { input: [[]], expected: 0 },
    ],
  },
  {
    id: 5, category: "Stacks", difficulty: "Easy",
    title: "Valid Parentheses",
    statement: "Given a string `s` containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid — every opening bracket must be closed by the same type, in the correct order.",
    examples: [
      { input: 's = "()[]{}"', output: "true" },
      { input: 's = "(]"', output: "false" },
    ],
    constraints: ["1 <= s.length <= 10^4", "s consists only of bracket characters"],
    functionName: "isValid",
    starterCode: `function isValid(s) {\n  // your code here\n}`,
    testCases: [
      { input: ["()[]{}"], expected: true },
      { input: ["(]"], expected: false },
      { input: ["([{}])"], expected: true },
      { input: ["((("], expected: false },
    ],
  },
  {
    id: 7, category: "Trees", difficulty: "Easy",
    title: "Sum of Array (Recursive Warm-up)",
    statement: "Write a recursive function that returns the sum of all elements in an array of integers. (A simple stand-in for tree/recursion practice — full tree-node problems are coming soon.)",
    examples: [
      { input: "arr = [1, 2, 3, 4]", output: "10" },
      { input: "arr = []", output: "0" },
    ],
    constraints: ["0 <= arr.length <= 1000"],
    functionName: "sumArray",
    starterCode: `function sumArray(arr) {\n  // your code here — try it recursively\n}`,
    testCases: [
      { input: [[1, 2, 3, 4]], expected: 10 },
      { input: [[]], expected: 0 },
      { input: [[5]], expected: 5 },
      { input: [[-1, 1, -2, 2]], expected: 0 },
    ],
  },
  {
    id: 9, category: "Graphs", difficulty: "Medium",
    title: "Count Pairs With Given Sum",
    statement: "Given an array of integers `nums` and a target sum, return the number of pairs (i, j) with i < j such that nums[i] + nums[j] equals target. (A stand-in counting problem — full graph-traversal problems are coming soon.)",
    examples: [
      { input: "nums = [1, 5, 7, -1], target = 6", output: "2", explanation: "(1,5) and (7,-1)" },
    ],
    constraints: ["1 <= nums.length <= 1000", "-10^6 <= nums[i] <= 10^6"],
    functionName: "countPairs",
    starterCode: `function countPairs(nums, target) {\n  // your code here\n}`,
    testCases: [
      { input: [[1, 5, 7, -1], 6], expected: 2 },
      { input: [[1, 1, 1, 1], 2], expected: 6 },
      { input: [[1, 2, 3], 100], expected: 0 },
    ],
  },
];

export default practiceProblems;
