// ============================================================
// PRACTICE PROBLEMS — organized by category
// Categories: Arrays, Strings, Stacks, Queues, Linked Lists,
//             Trees, Graphs, Recursion, Hashing, Dynamic Programming
// Linked List / Tree / Graph problems use array representations
// (next[] index arrays, level-order arrays, adjacency lists) since
// the runner only supports single-function-call-with-args shape.
// ============================================================

const practiceProblems = [

  // ============================== ARRAYS ==============================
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
    id: 20, category: "Arrays", difficulty: "Medium",
    title: "Maximum Subarray",
    statement: "Given an integer array `nums`, find the contiguous subarray with the largest sum and return that sum. (Kadane's Algorithm.)",
    examples: [
      { input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", output: "6", explanation: "[4,-1,2,1] sums to 6" },
    ],
    constraints: ["1 <= nums.length <= 10^5", "-10^4 <= nums[i] <= 10^4"],
    functionName: "maxSubArray",
    starterCode: `function maxSubArray(nums) {\n  // your code here\n}`,
    testCases: [
      { input: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], expected: 6 },
      { input: [[1]], expected: 1 },
      { input: [[-1, -2, -3]], expected: -1 },
    ],
  },
  {
    id: 21, category: "Arrays", difficulty: "Easy",
    title: "Best Time to Buy and Sell Stock",
    statement: "Given an array `prices` where prices[i] is the stock price on day i, return the max profit from buying on one day and selling on a later day. Return 0 if no profit is possible.",
    examples: [
      { input: "prices = [7,1,5,3,6,4]", output: "5", explanation: "Buy at 1, sell at 6" },
    ],
    constraints: ["1 <= prices.length <= 10^5", "0 <= prices[i] <= 10^4"],
    functionName: "maxProfit",
    starterCode: `function maxProfit(prices) {\n  // your code here\n}`,
    testCases: [
      { input: [[7, 1, 5, 3, 6, 4]], expected: 5 },
      { input: [[7, 6, 4, 3, 1]], expected: 0 },
      { input: [[1, 2]], expected: 1 },
    ],
  },
  {
    id: 22, category: "Arrays", difficulty: "Easy",
    title: "Move Zeroes",
    statement: "Given an array `nums`, move all 0's to the end while keeping the relative order of the non-zero elements. Return the resulting array.",
    examples: [
      { input: "nums = [0,1,0,3,12]", output: "[1,3,12,0,0]" },
    ],
    constraints: ["1 <= nums.length <= 10^4"],
    functionName: "moveZeroes",
    starterCode: `function moveZeroes(nums) {\n  // your code here — return the modified array\n}`,
    testCases: [
      { input: [[0, 1, 0, 3, 12]], expected: [1, 3, 12, 0, 0] },
      { input: [[0]], expected: [0] },
      { input: [[1, 2, 3]], expected: [1, 2, 3] },
    ],
  },
  {
    id: 23, category: "Arrays", difficulty: "Medium",
    title: "Merge Intervals",
    statement: "Given an array of intervals `[start, end]`, merge all overlapping intervals and return an array of the non-overlapping intervals covering all the input intervals.",
    examples: [
      { input: "intervals = [[1,3],[2,6],[8,10],[15,18]]", output: "[[1,6],[8,10],[15,18]]" },
    ],
    constraints: ["1 <= intervals.length <= 10^4"],
    functionName: "mergeIntervals",
    starterCode: `function mergeIntervals(intervals) {\n  // your code here — sort by start, then merge\n}`,
    testCases: [
      { input: [[[1, 3], [2, 6], [8, 10], [15, 18]]], expected: [[1, 6], [8, 10], [15, 18]] },
      { input: [[[1, 4], [4, 5]]], expected: [[1, 5]] },
    ],
  },
  {
    id: 24, category: "Arrays", difficulty: "Medium",
    title: "Product of Array Except Self",
    statement: "Given an integer array `nums`, return an array `answer` where answer[i] equals the product of all elements except nums[i]. Do not use division.",
    examples: [
      { input: "nums = [1,2,3,4]", output: "[24,12,8,6]" },
    ],
    constraints: ["2 <= nums.length <= 10^5"],
    functionName: "productExceptSelf",
    starterCode: `function productExceptSelf(nums) {\n  // your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4]], expected: [24, 12, 8, 6] },
      { input: [[-1, 1, 0, -3, 3]], expected: [0, 0, 9, 0, 0] },
    ],
  },
  {
    id: 25, category: "Arrays", difficulty: "Medium",
    title: "Rotate Array",
    statement: "Given an array `nums`, rotate it to the right by `k` steps and return the rotated array.",
    examples: [
      { input: "nums = [1,2,3,4,5,6,7], k = 3", output: "[5,6,7,1,2,3,4]" },
    ],
    constraints: ["1 <= nums.length <= 10^5", "0 <= k <= 10^5"],
    functionName: "rotateArray",
    starterCode: `function rotateArray(nums, k) {\n  // your code here — return the rotated array\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5, 6, 7], 3], expected: [5, 6, 7, 1, 2, 3, 4] },
      { input: [[-1, -100, 3, 99], 2], expected: [3, 99, -1, -100] },
    ],
  },

  // ============================== STRINGS ==============================
  {
    id: 10, category: "Strings", difficulty: "Medium",
    title: "Reverse Words in a String",
    statement: "Given an input string `s`, reverse the order of the words. A word is a sequence of non-space characters. Return a string with words in reverse order, separated by a single space, with no leading/trailing/extra spaces.",
    examples: [
      { input: 's = "the sky is blue"', output: '"blue is sky the"' },
      { input: 's = "  hello world  "', output: '"world hello"' },
    ],
    constraints: ["1 <= s.length <= 10^4", "s contains English letters, digits, and spaces", "There is at least one word in s"],
    functionName: "reverseWords",
    starterCode: `function reverseWords(s) {\n  // your code here\n}`,
    testCases: [
      { input: ["the sky is blue"], expected: "blue is sky the" },
      { input: ["  hello world  "], expected: "world hello" },
      { input: ["a good   example"], expected: "example good a" },
    ],
  },
  {
    id: 26, category: "Strings", difficulty: "Easy",
    title: "Valid Anagram",
    statement: "Given two strings `s` and `t`, return true if `t` is an anagram of `s` (same characters, same frequency), false otherwise.",
    examples: [
      { input: 's = "anagram", t = "nagaram"', output: "true" },
      { input: 's = "rat", t = "car"', output: "false" },
    ],
    constraints: ["1 <= s.length, t.length <= 5*10^4"],
    functionName: "isAnagram",
    starterCode: `function isAnagram(s, t) {\n  // your code here\n}`,
    testCases: [
      { input: ["anagram", "nagaram"], expected: true },
      { input: ["rat", "car"], expected: false },
    ],
  },
  {
    id: 27, category: "Strings", difficulty: "Medium",
    title: "Longest Substring Without Repeating Characters",
    statement: "Given a string `s`, find the length of the longest substring without repeating characters.",
    examples: [
      { input: 's = "abcabcbb"', output: "3", explanation: '"abc" has length 3' },
    ],
    constraints: ["0 <= s.length <= 5*10^4"],
    functionName: "lengthOfLongestSubstring",
    starterCode: `function lengthOfLongestSubstring(s) {\n  // your code here — sliding window\n}`,
    testCases: [
      { input: ["abcabcbb"], expected: 3 },
      { input: ["bbbbb"], expected: 1 },
      { input: ["pwwkew"], expected: 3 },
      { input: [""], expected: 0 },
    ],
  },
  {
    id: 28, category: "Strings", difficulty: "Medium",
    title: "Longest Palindromic Substring",
    statement: "Given a string `s`, return the longest palindromic substring in `s`.",
    examples: [
      { input: 's = "babad"', output: '"bab" (or "aba")' },
    ],
    constraints: ["1 <= s.length <= 1000"],
    functionName: "longestPalindrome",
    starterCode: `function longestPalindrome(s) {\n  // your code here — expand around center\n}`,
    testCases: [
      { input: ["cbbd"], expected: "bb" },
      { input: ["a"], expected: "a" },
    ],
  },
  {
    id: 29, category: "Strings", difficulty: "Medium",
    title: "Group Anagrams",
    statement: "Given an array of strings `strs`, group the anagrams together. Return the groups in any order, but each group's words in original relative order.",
    examples: [
      { input: 'strs = ["eat","tea","tan","ate","nat","bat"]', output: '[["eat","tea","ate"],["tan","nat"],["bat"]]' },
    ],
    constraints: ["1 <= strs.length <= 10^4"],
    functionName: "groupAnagrams",
    starterCode: `function groupAnagrams(strs) {\n  // your code here — return an array of arrays\n}`,
    testCases: [
      { input: [["eat", "tea", "tan", "ate", "nat", "bat"]], expected: [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]] },
    ],
  },
  {
    id: 30, category: "Strings", difficulty: "Easy",
    title: "Valid Palindrome",
    statement: "Given a string `s`, return true if it is a palindrome after converting to lowercase and removing all non-alphanumeric characters.",
    examples: [
      { input: 's = "A man, a plan, a canal: Panama"', output: "true" },
    ],
    constraints: ["1 <= s.length <= 2*10^5"],
    functionName: "isPalindrome",
    starterCode: `function isPalindrome(s) {\n  // your code here\n}`,
    testCases: [
      { input: ["A man, a plan, a canal: Panama"], expected: true },
      { input: ["race a car"], expected: false },
      { input: [" "], expected: true },
    ],
  },
  {
    id: 31, category: "Strings", difficulty: "Medium",
    title: "String Compression",
    statement: "Given a string `s` of lowercase letters, compress consecutive repeated characters as `char + count` (omit count if it's 1). Return the compressed string.",
    examples: [
      { input: 's = "aabcccccaaa"', output: '"a2b1c5a3"' },
    ],
    constraints: ["1 <= s.length <= 2000"],
    functionName: "compressString",
    starterCode: `function compressString(s) {\n  // your code here\n}`,
    testCases: [
      { input: ["aabcccccaaa"], expected: "a2b1c5a3" },
      { input: ["abc"], expected: "abc" },
    ],
  },
  {
    id: 32, category: "Strings", difficulty: "Medium",
    title: "Count and Say",
    statement: "The count-and-say sequence starts with \"1\". Each term is generated by describing the previous term (run-length encoding as digits). Given `n`, return the nth term.",
    examples: [
      { input: "n = 4", output: '"1211"', explanation: '1 -> "11" -> "21" -> "1211"' },
    ],
    constraints: ["1 <= n <= 30"],
    functionName: "countAndSay",
    starterCode: `function countAndSay(n) {\n  // your code here\n}`,
    testCases: [
      { input: [1], expected: "1" },
      { input: [4], expected: "1211" },
    ],
  },

  // ============================== STACKS ==============================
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
    id: 33, category: "Stacks", difficulty: "Medium",
    title: "Next Greater Element",
    statement: "Given an array `nums`, return an array `result` where result[i] is the next element to the right of nums[i] that is greater than nums[i], or -1 if none exists.",
    examples: [
      { input: "nums = [2,1,2,4,3]", output: "[4,2,4,-1,-1]" },
    ],
    constraints: ["1 <= nums.length <= 10^4"],
    functionName: "nextGreaterElement",
    starterCode: `function nextGreaterElement(nums) {\n  // your code here — use a stack\n}`,
    testCases: [
      { input: [[2, 1, 2, 4, 3]], expected: [4, 2, 4, -1, -1] },
      { input: [[5, 4, 3, 2, 1]], expected: [-1, -1, -1, -1, -1] },
    ],
  },
  {
    id: 34, category: "Stacks", difficulty: "Medium",
    title: "Evaluate Reverse Polish Notation",
    statement: "Evaluate the value of an arithmetic expression given as an array of tokens in Reverse Polish Notation. Valid operators are +, -, *, /. Division truncates toward zero.",
    examples: [
      { input: 'tokens = ["2","1","+","3","*"]', output: "9" },
    ],
    constraints: ["1 <= tokens.length <= 10^4"],
    functionName: "evalRPN",
    starterCode: `function evalRPN(tokens) {\n  // your code here — use a stack\n}`,
    testCases: [
      { input: [["2", "1", "+", "3", "*"]], expected: 9 },
      { input: [["4", "13", "5", "/", "+"]], expected: 6 },
    ],
  },
  {
    id: 35, category: "Stacks", difficulty: "Medium",
    title: "Min Stack Queries",
    statement: "Given an array of operations (each `[\"push\", val]`, `[\"pop\"]`, or `[\"getMin\"]`), simulate a stack that supports retrieving the minimum element in O(1), and return an array of the results from each `\"getMin\"` call, in order.",
    examples: [
      { input: 'ops = [["push",-2],["push",0],["push",-3],["getMin"],["pop"],["getMin"]]', output: "[-3,-2]" },
    ],
    constraints: ["1 <= ops.length <= 10^4"],
    functionName: "minStackQueries",
    starterCode: `function minStackQueries(ops) {\n  // your code here — return array of getMin results\n}`,
    testCases: [
      { input: [[["push", -2], ["push", 0], ["push", -3], ["getMin"], ["pop"], ["getMin"]]], expected: [-3, -2] },
    ],
  },
  {
    id: 36, category: "Stacks", difficulty: "Medium",
    title: "Daily Temperatures",
    statement: "Given an array `temperatures`, return an array `answer` where answer[i] is the number of days until a warmer temperature. If none, use 0.",
    examples: [
      { input: "temperatures = [73,74,75,71,69,72,76,73]", output: "[1,1,4,2,1,1,0,0]" },
    ],
    constraints: ["1 <= temperatures.length <= 10^5"],
    functionName: "dailyTemperatures",
    starterCode: `function dailyTemperatures(temperatures) {\n  // your code here — use a stack of indices\n}`,
    testCases: [
      { input: [[73, 74, 75, 71, 69, 72, 76, 73]], expected: [1, 1, 4, 2, 1, 1, 0, 0] },
    ],
  },
  {
    id: 37, category: "Stacks", difficulty: "Hard",
    title: "Largest Rectangle in Histogram",
    statement: "Given an array `heights` representing histogram bar heights (width 1 each), return the area of the largest rectangle that can be formed within the histogram.",
    examples: [
      { input: "heights = [2,1,5,6,2,3]", output: "10" },
    ],
    constraints: ["1 <= heights.length <= 10^5"],
    functionName: "largestRectangleArea",
    starterCode: `function largestRectangleArea(heights) {\n  // your code here — use a monotonic stack\n}`,
    testCases: [
      { input: [[2, 1, 5, 6, 2, 3]], expected: 10 },
      { input: [[2, 4]], expected: 4 },
    ],
  },
  {
    id: 38, category: "Stacks", difficulty: "Medium",
    title: "Decode String",
    statement: "Given an encoded string like `\"3[a2[c]]\"`, return its decoded string (`\"accaccacc\"`). The encoding rule is `k[encoded_string]`, where the encoded_string is repeated k times.",
    examples: [
      { input: 's = "3[a]2[bc]"', output: '"aaabcbc"' },
    ],
    constraints: ["1 <= s.length <= 30"],
    functionName: "decodeString",
    starterCode: `function decodeString(s) {\n  // your code here — use a stack\n}`,
    testCases: [
      { input: ["3[a]2[bc]"], expected: "aaabcbc" },
      { input: ["3[a2[c]]"], expected: "accaccacc" },
    ],
  },

  // ============================== QUEUES ==============================
  {
    id: 39, category: "Queues", difficulty: "Hard",
    title: "Sliding Window Maximum",
    statement: "Given an array `nums` and a window size `k`, return an array of the maximum value in each sliding window as it moves left to right.",
    examples: [
      { input: "nums = [1,3,-1,-3,5,3,6,7], k = 3", output: "[3,3,5,5,6,7]" },
    ],
    constraints: ["1 <= nums.length <= 10^5", "1 <= k <= nums.length"],
    functionName: "maxSlidingWindow",
    starterCode: `function maxSlidingWindow(nums, k) {\n  // your code here — use a deque\n}`,
    testCases: [
      { input: [[1, 3, -1, -3, 5, 3, 6, 7], 3], expected: [3, 3, 5, 5, 6, 7] },
      { input: [[1], 1], expected: [1] },
    ],
  },
  {
    id: 40, category: "Queues", difficulty: "Medium",
    title: "Implement Queue Using Two Stacks",
    statement: "Given an array of operations (`[\"enqueue\", val]`, `[\"dequeue\"]`, or `[\"peek\"]`), simulate a FIFO queue built from two stacks, and return an array of the results from each `\"dequeue\"`/`\"peek\"` call, in order.",
    examples: [
      { input: 'ops = [["enqueue",1],["enqueue",2],["peek"],["dequeue"],["dequeue"]]', output: "[1,1,2]" },
    ],
    constraints: ["1 <= ops.length <= 10^4"],
    functionName: "queueFromStacks",
    starterCode: `function queueFromStacks(ops) {\n  // your code here — return array of dequeue/peek results\n}`,
    testCases: [
      { input: [[["enqueue", 1], ["enqueue", 2], ["peek"], ["dequeue"], ["dequeue"]]], expected: [1, 1, 2] },
    ],
  },
  {
    id: 41, category: "Queues", difficulty: "Medium",
    title: "First Unique Number in Stream",
    statement: "Given an array of numbers representing a stream in arrival order, return the first number that never repeats, processed with a queue that discards repeated fronts. Return -1 if all numbers repeat.",
    examples: [
      { input: "stream = [2,3,4,2,3,1]", output: "4" },
    ],
    constraints: ["1 <= stream.length <= 10^5"],
    functionName: "firstUniqueInStream",
    starterCode: `function firstUniqueInStream(stream) {\n  // your code here — use a queue + frequency map\n}`,
    testCases: [
      { input: [[2, 3, 4, 2, 3, 1]], expected: 4 },
      { input: [[7, 7]], expected: -1 },
    ],
  },
  {
    id: 42, category: "Queues", difficulty: "Medium",
    title: "Circular Queue Simulation",
    statement: "Given a capacity `k` and an array of operations (`[\"enqueue\", val]`, `[\"dequeue\"]`, `[\"isFull\"]`, `[\"isEmpty\"]`), simulate a fixed-size circular queue and return an array of the results from each query call (`isFull`/`isEmpty` return booleans; a failed enqueue/dequeue returns false).",
    examples: [
      { input: 'k = 2, ops = [["enqueue",1],["enqueue",2],["enqueue",3],["isFull"]]', output: "[true,true,false,true]" },
    ],
    constraints: ["1 <= k <= 1000"],
    functionName: "circularQueueSim",
    starterCode: `function circularQueueSim(k, ops) {\n  // your code here — return array of results per op\n}`,
    testCases: [
      { input: [2, [["enqueue", 1], ["enqueue", 2], ["enqueue", 3], ["isFull"]]], expected: [true, true, false, true] },
    ],
  },
  {
    id: 43, category: "Queues", difficulty: "Medium",
    title: "Task Scheduler Cooldown",
    statement: "Given an array of task letters and a cooldown `n` between two same tasks, return the minimum number of time units (including idle slots) needed to finish all tasks.",
    examples: [
      { input: 'tasks = ["A","A","A","B","B","B"], n = 2', output: "8" },
    ],
    constraints: ["1 <= tasks.length <= 10^4", "0 <= n <= 100"],
    functionName: "leastInterval",
    starterCode: `function leastInterval(tasks, n) {\n  // your code here — count frequencies, use a queue/heap idea\n}`,
    testCases: [
      { input: [["A", "A", "A", "B", "B", "B"], 2], expected: 8 },
      { input: [["A", "A", "A", "B", "B", "B"], 0], expected: 6 },
    ],
  },

  // ============================== LINKED LISTS ==============================
  // Represented as an array `next` where next[i] is the index the node points to (-1 = tail).
  {
    id: 44, category: "Linked Lists", difficulty: "Medium",
    title: "Detect Cycle in an Array-based Linked List",
    statement: "A linked list is given as `next[i]` = index the node points to (-1 if tail). Given a `start` index, return true if the list has a cycle, false otherwise. Use Floyd's slow/fast pointers.",
    examples: [
      { input: "next = [1,2,3,1], start = 0", output: "true" },
    ],
    constraints: ["1 <= next.length <= 10^4"],
    functionName: "hasCycle",
    starterCode: `function hasCycle(next, start) {\n  // your code here — Floyd's slow/fast pointer\n}`,
    testCases: [
      { input: [[1, 2, 3, 1], 0], expected: true },
      { input: [[1, 2, -1], 0], expected: false },
    ],
  },
  {
    id: 45, category: "Linked Lists", difficulty: "Easy",
    title: "Reverse Linked List",
    statement: "A linked list is given as `values[]` (node data in order) and `next[]` (next-index per node, -1 = tail), with a `start` index. Return an array of the values in reversed list order.",
    examples: [
      { input: "values = [1,2,3,4,5], next = [1,2,3,4,-1], start = 0", output: "[5,4,3,2,1]" },
    ],
    constraints: ["1 <= values.length <= 5000"],
    functionName: "reverseLinkedList",
    starterCode: `function reverseLinkedList(values, next, start) {\n  // your code here — return array of values in reversed order\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], [1, 2, 3, 4, -1], 0], expected: [5, 4, 3, 2, 1] },
      { input: [[1], [-1], 0], expected: [1] },
    ],
  },
  {
    id: 46, category: "Linked Lists", difficulty: "Easy",
    title: "Merge Two Sorted Lists",
    statement: "Given two sorted arrays representing linked-list values, `list1` and `list2`, return a single sorted array representing the merged list.",
    examples: [
      { input: "list1 = [1,2,4], list2 = [1,3,4]", output: "[1,1,2,3,4,4]" },
    ],
    constraints: ["0 <= list1.length, list2.length <= 50"],
    functionName: "mergeTwoLists",
    starterCode: `function mergeTwoLists(list1, list2) {\n  // your code here\n}`,
    testCases: [
      { input: [[1, 2, 4], [1, 3, 4]], expected: [1, 1, 2, 3, 4, 4] },
      { input: [[], []], expected: [] },
    ],
  },
  {
    id: 47, category: "Linked Lists", difficulty: "Easy",
    title: "Find Middle Node",
    statement: "Given a linked list as an array of `values`, return the value of the middle node. If there are two middle nodes, return the second one (slow/fast pointer style).",
    examples: [
      { input: "values = [1,2,3,4,5]", output: "3" },
      { input: "values = [1,2,3,4,5,6]", output: "4" },
    ],
    constraints: ["1 <= values.length <= 100"],
    functionName: "middleNode",
    starterCode: `function middleNode(values) {\n  // your code here — slow/fast pointer\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5]], expected: 3 },
      { input: [[1, 2, 3, 4, 5, 6]], expected: 4 },
    ],
  },
  {
    id: 48, category: "Linked Lists", difficulty: "Medium",
    title: "Remove Nth Node From End",
    statement: "Given a linked list as an array of `values` and an integer `n`, remove the nth node from the end and return the resulting array of values.",
    examples: [
      { input: "values = [1,2,3,4,5], n = 2", output: "[1,2,3,5]" },
    ],
    constraints: ["1 <= values.length <= 30", "1 <= n <= values.length"],
    functionName: "removeNthFromEnd",
    starterCode: `function removeNthFromEnd(values, n) {\n  // your code here — two-pointer, one pass ideally\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5], 2], expected: [1, 2, 3, 5] },
      { input: [[1], 1], expected: [] },
    ],
  },

  // ============================== TREES ==============================
  // Represented level-order in an array, with null for missing nodes.
  {
    id: 49, category: "Trees", difficulty: "Medium",
    title: "Binary Tree Level Order Sum",
    statement: "A binary tree is given level-order in an array (null = missing node, children of index i are 2i+1 and 2i+2). Return an array with the sum of node values at each level, computed with a queue-based BFS.",
    examples: [
      { input: "tree = [1,2,3,4,5,6,7]", output: "[1,5,22]" },
    ],
    constraints: ["0 <= tree.length <= 10^4"],
    functionName: "levelOrderSum",
    starterCode: `function levelOrderSum(tree) {\n  // your code here — BFS by index, sum per level\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5, 6, 7]], expected: [1, 5, 22] },
      { input: [[1, null, 2, null, 3]], expected: [1, 2, 3] },
    ],
  },
  {
    id: 50, category: "Trees", difficulty: "Easy",
    title: "Maximum Depth of Binary Tree",
    statement: "A binary tree is given level-order in an array (null = missing node). Return its maximum depth.",
    examples: [
      { input: "tree = [3,9,20,null,null,15,7]", output: "3" },
    ],
    constraints: ["0 <= tree.length <= 10^4"],
    functionName: "maxDepth",
    starterCode: `function maxDepth(tree) {\n  // your code here\n}`,
    testCases: [
      { input: [[3, 9, 20, null, null, 15, 7]], expected: 3 },
      { input: [[]], expected: 0 },
    ],
  },
  {
    id: 51, category: "Trees", difficulty: "Easy",
    title: "Invert Binary Tree",
    statement: "A binary tree is given level-order in an array. Return the level-order array of the tree after inverting it (swapping every left/right child).",
    examples: [
      { input: "tree = [4,2,7,1,3,6,9]", output: "[4,7,2,9,6,3,1]" },
    ],
    constraints: ["0 <= tree.length <= 100"],
    functionName: "invertTree",
    starterCode: `function invertTree(tree) {\n  // your code here — return the inverted level-order array\n}`,
    testCases: [
      { input: [[4, 2, 7, 1, 3, 6, 9]], expected: [4, 7, 2, 9, 6, 3, 1] },
      { input: [[]], expected: [] },
    ],
  },
  {
    id: 52, category: "Trees", difficulty: "Medium",
    title: "Diameter of Binary Tree",
    statement: "A binary tree is given level-order in an array. Return the length (in edges) of the longest path between any two nodes in the tree.",
    examples: [
      { input: "tree = [1,2,3,4,5]", output: "3", explanation: "Path 4-2-1-3 or 5-2-1-3" },
    ],
    constraints: ["1 <= tree.length <= 10^4"],
    functionName: "diameterOfBinaryTree",
    starterCode: `function diameterOfBinaryTree(tree) {\n  // your code here\n}`,
    testCases: [
      { input: [[1, 2, 3, 4, 5]], expected: 3 },
      { input: [[1]], expected: 0 },
    ],
  },
  {
    id: 53, category: "Trees", difficulty: "Medium",
    title: "Path Sum",
    statement: "A binary tree is given level-order in an array, plus a `targetSum`. Return true if the tree has a root-to-leaf path whose values sum to targetSum.",
    examples: [
      { input: "tree = [5,4,8,11,null,13,4,7,2,null,null,null,1], targetSum = 22", output: "true" },
    ],
    constraints: ["0 <= tree.length <= 5000"],
    functionName: "hasPathSum",
    starterCode: `function hasPathSum(tree, targetSum) {\n  // your code here\n}`,
    testCases: [
      { input: [[5, 4, 8, 11, null, 13, 4, 7, 2, null, null, null, 1], 22], expected: true },
      { input: [[1, 2, 3], 5], expected: false },
    ],
  },

  // ============================== GRAPHS ==============================
  {
    id: 9, category: "Graphs", difficulty: "Medium",
    title: "Count Pairs With Given Sum",
    statement: "Given an array of integers `nums` and a target sum, return the number of pairs (i, j) with i < j such that nums[i] + nums[j] equals target. (A stand-in counting problem.)",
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
  {
    id: 54, category: "Graphs", difficulty: "Medium",
    title: "Number of Islands",
    statement: "Given a 2D grid of '1' (land) and '0' (water), return the number of islands. An island is surrounded by water and formed by connecting adjacent lands horizontally/vertically.",
    examples: [
      { input: 'grid = [["1","1","0"],["1","0","0"],["0","0","1"]]', output: "2" },
    ],
    constraints: ["1 <= grid.length, grid[0].length <= 300"],
    functionName: "numIslands",
    starterCode: `function numIslands(grid) {\n  // your code here — DFS/BFS flood fill\n}`,
    testCases: [
      { input: [[["1", "1", "0"], ["1", "0", "0"], ["0", "0", "1"]]], expected: 2 },
    ],
  },
  {
    id: 55, category: "Graphs", difficulty: "Easy",
    title: "Flood Fill",
    statement: "Given an image grid, a starting pixel `[sr, sc]`, and a `newColor`, flood-fill the connected region of the same color starting from that pixel. Return the modified grid.",
    examples: [
      { input: "image = [[1,1,1],[1,1,0],[1,0,1]], sr=1, sc=1, newColor=2", output: "[[2,2,2],[2,2,0],[2,0,1]]" },
    ],
    constraints: ["1 <= image.length, image[0].length <= 50"],
    functionName: "floodFill",
    starterCode: `function floodFill(image, sr, sc, newColor) {\n  // your code here\n}`,
    testCases: [
      { input: [[[1, 1, 1], [1, 1, 0], [1, 0, 1]], 1, 1, 2], expected: [[2, 2, 2], [2, 2, 0], [2, 0, 1]] },
    ],
  },
  {
    id: 56, category: "Graphs", difficulty: "Medium",
    title: "Course Schedule (Cycle Detection)",
    statement: "Given `numCourses` and a list of prerequisite pairs `[a, b]` (must take b before a), return true if it's possible to finish all courses (i.e. the prerequisite graph has no cycle).",
    examples: [
      { input: "numCourses = 2, prerequisites = [[1,0]]", output: "true" },
      { input: "numCourses = 2, prerequisites = [[1,0],[0,1]]", output: "false" },
    ],
    constraints: ["1 <= numCourses <= 2000"],
    functionName: "canFinish",
    starterCode: `function canFinish(numCourses, prerequisites) {\n  // your code here — detect a cycle in a directed graph\n}`,
    testCases: [
      { input: [2, [[1, 0]]], expected: true },
      { input: [2, [[1, 0], [0, 1]]], expected: false },
    ],
  },
  {
    id: 57, category: "Graphs", difficulty: "Medium",
    title: "BFS Traversal Order",
    statement: "Given the number of nodes `n`, an adjacency list `edges` (array of `[u, v]` undirected edges), and a `start` node, return the BFS traversal order starting from `start` (visiting neighbors in ascending order).",
    examples: [
      { input: "n = 5, edges = [[0,1],[0,2],[1,3],[2,4]], start = 0", output: "[0,1,2,3,4]" },
    ],
    constraints: ["1 <= n <= 1000"],
    functionName: "bfsOrder",
    starterCode: `function bfsOrder(n, edges, start) {\n  // your code here — build adjacency list, then BFS with a queue\n}`,
    testCases: [
      { input: [5, [[0, 1], [0, 2], [1, 3], [2, 4]], 0], expected: [0, 1, 2, 3, 4] },
    ],
  },
  {
    id: 58, category: "Graphs", difficulty: "Medium",
    title: "Number of Connected Components",
    statement: "Given `n` nodes labeled 0 to n-1 and an array of undirected `edges`, return the number of connected components in the graph.",
    examples: [
      { input: "n = 5, edges = [[0,1],[1,2],[3,4]]", output: "2" },
    ],
    constraints: ["1 <= n <= 2000"],
    functionName: "countComponents",
    starterCode: `function countComponents(n, edges) {\n  // your code here — DFS/BFS or union-find\n}`,
    testCases: [
      { input: [5, [[0, 1], [1, 2], [3, 4]]], expected: 2 },
      { input: [4, []], expected: 4 },
    ],
  },

  // ============================== RECURSION ==============================
  {
    id: 7, category: "Recursion", difficulty: "Easy",
    title: "Sum of Array (Recursive Warm-up)",
    statement: "Write a recursive function that returns the sum of all elements in an array of integers.",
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
    id: 59, category: "Recursion", difficulty: "Easy",
    title: "Factorial",
    statement: "Write a recursive function that returns n! (the factorial of n).",
    examples: [
      { input: "n = 5", output: "120" },
    ],
    constraints: ["0 <= n <= 15"],
    functionName: "factorial",
    starterCode: `function factorial(n) {\n  // your code here — recursive base case + recursive call\n}`,
    testCases: [
      { input: [5], expected: 120 },
      { input: [0], expected: 1 },
      { input: [1], expected: 1 },
    ],
  },
  {
    id: 60, category: "Recursion", difficulty: "Easy",
    title: "Fibonacci Number",
    statement: "Write a recursive function that returns the nth Fibonacci number (F(0)=0, F(1)=1, F(n)=F(n-1)+F(n-2)).",
    examples: [
      { input: "n = 6", output: "8" },
    ],
    constraints: ["0 <= n <= 30"],
    functionName: "fib",
    starterCode: `function fib(n) {\n  // your code here\n}`,
    testCases: [
      { input: [0], expected: 0 },
      { input: [1], expected: 1 },
      { input: [6], expected: 8 },
    ],
  },
  {
    id: 61, category: "Recursion", difficulty: "Medium",
    title: "Power Function (pow(x, n))",
    statement: "Implement `myPow(x, n)`, computing x raised to the power n, recursively, in O(log n) time using fast exponentiation.",
    examples: [
      { input: "x = 2.0, n = 10", output: "1024.0" },
      { input: "x = 2.0, n = -2", output: "0.25" },
    ],
    constraints: ["-100 <= n <= 100"],
    functionName: "myPow",
    starterCode: `function myPow(x, n) {\n  // your code here — recursive fast exponentiation\n}`,
    testCases: [
      { input: [2.0, 10], expected: 1024.0 },
      { input: [2.0, -2], expected: 0.25 },
      { input: [2.0, 0], expected: 1.0 },
    ],
  },
  {
    id: 62, category: "Recursion", difficulty: "Medium",
    title: "Subsets (Power Set)",
    statement: "Given an array `nums` of unique integers, return all possible subsets (the power set), using recursion/backtracking. Order of subsets/elements does not matter for grading (they'll be compared as sets).",
    examples: [
      { input: "nums = [1,2,3]", output: "[[],[1],[2],[3],[1,2],[1,3],[2,3],[1,2,3]] (any order)" },
    ],
    constraints: ["1 <= nums.length <= 10"],
    functionName: "subsets",
    starterCode: `function subsets(nums) {\n  // your code here — recursive backtracking, return array of arrays\n}`,
    testCases: [
      { input: [[1, 2]], expected: [[], [1], [2], [1, 2]] },
    ],
  },

  // ============================== HASHING ==============================
  {
    id: 63, category: "Hashing", difficulty: "Easy",
    title: "Contains Duplicate",
    statement: "Given an integer array `nums`, return true if any value appears at least twice, false if every element is distinct.",
    examples: [
      { input: "nums = [1,2,3,1]", output: "true" },
      { input: "nums = [1,2,3,4]", output: "false" },
    ],
    constraints: ["1 <= nums.length <= 10^5"],
    functionName: "containsDuplicate",
    starterCode: `function containsDuplicate(nums) {\n  // your code here — use a Set/Map\n}`,
    testCases: [
      { input: [[1, 2, 3, 1]], expected: true },
      { input: [[1, 2, 3, 4]], expected: false },
    ],
  },
  {
    id: 64, category: "Hashing", difficulty: "Medium",
    title: "Top K Frequent Elements",
    statement: "Given an integer array `nums` and an integer `k`, return the k most frequent elements, sorted by frequency descending (ties broken by first appearance).",
    examples: [
      { input: "nums = [1,1,1,2,2,3], k = 2", output: "[1,2]" },
    ],
    constraints: ["1 <= nums.length <= 10^5", "k is in the valid range"],
    functionName: "topKFrequent",
    starterCode: `function topKFrequent(nums, k) {\n  // your code here — frequency map + sort\n}`,
    testCases: [
      { input: [[1, 1, 1, 2, 2, 3], 2], expected: [1, 2] },
      { input: [[1], 1], expected: [1] },
    ],
  },
  {
    id: 65, category: "Hashing", difficulty: "Medium",
    title: "Subarray Sum Equals K",
    statement: "Given an array of integers `nums` and an integer `k`, return the total number of contiguous subarrays whose sum equals k. Use a prefix-sum hash map for an O(n) solution.",
    examples: [
      { input: "nums = [1,1,1], k = 2", output: "2" },
    ],
    constraints: ["1 <= nums.length <= 2*10^4"],
    functionName: "subarraySum",
    starterCode: `function subarraySum(nums, k) {\n  // your code here — prefix sum + hash map\n}`,
    testCases: [
      { input: [[1, 1, 1], 2], expected: 2 },
      { input: [[1, 2, 3], 3], expected: 2 },
    ],
  },
  {
    id: 66, category: "Hashing", difficulty: "Easy",
    title: "Intersection of Two Arrays",
    statement: "Given two integer arrays `nums1` and `nums2`, return an array of their intersection — each element must be unique and order doesn't matter.",
    examples: [
      { input: "nums1 = [1,2,2,1], nums2 = [2,2]", output: "[2]" },
    ],
    constraints: ["1 <= nums1.length, nums2.length <= 1000"],
    functionName: "intersection",
    starterCode: `function intersection(nums1, nums2) {\n  // your code here — use Sets, return array (any order)\n}`,
    testCases: [
      { input: [[1, 2, 2, 1], [2, 2]], expected: [2] },
      { input: [[4, 9, 5], [9, 4, 9, 8, 4]], expected: [4, 9] },
    ],
  },
  {
    id: 67, category: "Hashing", difficulty: "Easy",
    title: "Majority Element",
    statement: "Given an array `nums` of size n, return the majority element (the element that appears more than n/2 times). Assume it always exists.",
    examples: [
      { input: "nums = [2,2,1,1,1,2,2]", output: "2" },
    ],
    constraints: ["1 <= nums.length <= 5*10^4"],
    functionName: "majorityElement",
    starterCode: `function majorityElement(nums) {\n  // your code here — frequency map, or Boyer-Moore voting\n}`,
    testCases: [
      { input: [[3, 2, 3]], expected: 3 },
      { input: [[2, 2, 1, 1, 1, 2, 2]], expected: 2 },
    ],
  },

  // ============================== DYNAMIC PROGRAMMING ==============================
  {
    id: 68, category: "Dynamic Programming", difficulty: "Easy",
    title: "Climbing Stairs",
    statement: "You're climbing a staircase of `n` steps. Each time you can climb 1 or 2 steps. Return the number of distinct ways to reach the top.",
    examples: [
      { input: "n = 3", output: "3" },
    ],
    constraints: ["1 <= n <= 45"],
    functionName: "climbStairs",
    starterCode: `function climbStairs(n) {\n  // your code here — DP (like Fibonacci)\n}`,
    testCases: [
      { input: [2], expected: 2 },
      { input: [3], expected: 3 },
      { input: [5], expected: 8 },
    ],
  },
  {
    id: 69, category: "Dynamic Programming", difficulty: "Medium",
    title: "House Robber",
    statement: "Given an array `nums` of money in each house, return the max amount you can rob without robbing two adjacent houses.",
    examples: [
      { input: "nums = [1,2,3,1]", output: "4", explanation: "Rob house 1 and 3: 1+3=4" },
    ],
    constraints: ["1 <= nums.length <= 100"],
    functionName: "rob",
    starterCode: `function rob(nums) {\n  // your code here — DP\n}`,
    testCases: [
      { input: [[1, 2, 3, 1]], expected: 4 },
      { input: [[2, 7, 9, 3, 1]], expected: 12 },
    ],
  },
  {
    id: 70, category: "Dynamic Programming", difficulty: "Medium",
    title: "Coin Change",
    statement: "Given an array of coin denominations `coins` and an amount `amount`, return the fewest number of coins needed to make up that amount, or -1 if impossible.",
    examples: [
      { input: "coins = [1,2,5], amount = 11", output: "3", explanation: "5+5+1" },
    ],
    constraints: ["1 <= coins.length <= 12", "0 <= amount <= 10^4"],
    functionName: "coinChange",
    starterCode: `function coinChange(coins, amount) {\n  // your code here — bottom-up DP\n}`,
    testCases: [
      { input: [[1, 2, 5], 11], expected: 3 },
      { input: [[2], 3], expected: -1 },
      { input: [[1], 0], expected: 0 },
    ],
  },
  {
    id: 71, category: "Dynamic Programming", difficulty: "Medium",
    title: "Longest Increasing Subsequence",
    statement: "Given an integer array `nums`, return the length of the longest strictly increasing subsequence.",
    examples: [
      { input: "nums = [10,9,2,5,3,7,101,18]", output: "4", explanation: "[2,3,7,101]" },
    ],
    constraints: ["1 <= nums.length <= 2500"],
    functionName: "lengthOfLIS",
    starterCode: `function lengthOfLIS(nums) {\n  // your code here — DP (O(n^2) is fine)\n}`,
    testCases: [
      { input: [[10, 9, 2, 5, 3, 7, 101, 18]], expected: 4 },
      { input: [[0, 1, 0, 3, 2, 3]], expected: 4 },
    ],
  },
  {
    id: 72, category: "Dynamic Programming", difficulty: "Medium",
    title: "Unique Paths",
    statement: "A robot starts at the top-left of an `m x n` grid and can only move down or right. Return the number of unique paths to the bottom-right corner.",
    examples: [
      { input: "m = 3, n = 7", output: "28" },
    ],
    constraints: ["1 <= m, n <= 100"],
    functionName: "uniquePaths",
    starterCode: `function uniquePaths(m, n) {\n  // your code here — 2D DP\n}`,
    testCases: [
      { input: [3, 7], expected: 28 },
      { input: [3, 2], expected: 3 },
    ],
  },

];

export default practiceProblems;