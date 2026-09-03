// =========================================================================
// LEARN CONTENT — theory data for the Learn section.
// Each entry: definition, complexity table, operations (with code), use
// cases, and when-not-to-use notes. Keys match dataStructures[].key in
// HomePage so clicking a homepage card jumps straight to the right topic.
// =========================================================================

const learnContent = {
  arrays: {
    name: "Arrays",
    color: "#7c3aed",
    definition:
      "An array is a linear collection of elements stored in contiguous memory locations, where each element can be accessed directly using its index. Because memory is allocated in one continuous block, arrays offer constant-time access to any element but are less flexible when it comes to resizing or inserting elements in the middle.",
    complexity: [
      { op: "Access", time: "O(1)", note: "Direct index lookup" },
      { op: "Search", time: "O(n)", note: "Linear scan (unsorted)" },
      { op: "Insertion (end)", time: "O(1)*", note: "Amortized for dynamic arrays" },
      { op: "Insertion (middle)", time: "O(n)", note: "Requires shifting elements" },
      { op: "Deletion", time: "O(n)", note: "Requires shifting elements" },
    ],
    space: "O(n)",
    operations: [
      {
        name: "Access by index",
        complexity: "O(1)",
        code: `const arr = [10, 20, 30, 40];\nconst value = arr[2]; // 30`,
      },
      {
        name: "Traverse",
        complexity: "O(n)",
        code: `for (let i = 0; i < arr.length; i++) {\n  console.log(arr[i]);\n}`,
      },
      {
        name: "Insert at end",
        complexity: "O(1) amortized",
        code: `arr.push(50); // [10, 20, 30, 40, 50]`,
      },
      {
        name: "Insert at index",
        complexity: "O(n)",
        code: `arr.splice(1, 0, 15); // insert 15 at index 1\n// shifts all elements after index 1 to the right`,
      },
      {
        name: "Delete at index",
        complexity: "O(n)",
        code: `arr.splice(2, 1); // removes 1 element at index 2\n// shifts all elements after it to the left`,
      },
      {
        name: "Linear search",
        complexity: "O(n)",
        code: `function linearSearch(arr, target) {\n  for (let i = 0; i < arr.length; i++) {\n    if (arr[i] === target) return i;\n  }\n  return -1;\n}`,
      },
    ],
    useCases: [
      "Storing and iterating over fixed or predictable-size collections (lists of scores, coordinates, pixel data)",
      "Implementing other data structures — stacks, queues, and hash tables are often built on arrays internally",
      "Matrix and grid-based problems (image processing, game boards, dynamic programming tables)",
    ],
    whenNot:
      "Avoid arrays when you need frequent insertions/deletions in the middle of the collection — a linked list handles that in O(1) once you have a reference to the node, versus O(n) for an array.",
    advantages: [
      "Constant-time access to any element via its index",
      "Excellent cache locality — contiguous memory means faster iteration than pointer-based structures",
      "Simple to implement and reason about; supported natively in every language",
      "Low memory overhead per element (no extra pointers like a linked list needs)",
    ],
    disadvantages: [
      "Fixed size in many languages — resizing a full static array means allocating a new block and copying everything, O(n)",
      "Insertion or deletion in the middle requires shifting every subsequent element, O(n)",
      "Wastes memory if the array is over-allocated to leave room for growth",
    ],
  },

  linked_lists: {
    name: "Linked Lists",
    color: "#10b981",
    definition:
      "A linked list is a linear data structure where elements (called nodes) are not stored in contiguous memory. Instead, each node holds a value and a pointer/reference to the next node in the sequence. This makes insertion and deletion very efficient at known positions, at the cost of losing constant-time random access.",
    complexity: [
      { op: "Access", time: "O(n)", note: "Must traverse from head" },
      { op: "Search", time: "O(n)", note: "Linear traversal" },
      { op: "Insertion (head)", time: "O(1)", note: "Just re-point the head" },
      { op: "Insertion (tail)", time: "O(n)", note: "O(1) if a tail pointer is kept" },
      { op: "Deletion (head)", time: "O(1)", note: "Just re-point the head" },
    ],
    space: "O(n)",
    operations: [
      {
        name: "Node structure",
        complexity: "—",
        code: `class Node {\n  constructor(value) {\n    this.value = value;\n    this.next = null;\n  }\n}`,
      },
      {
        name: "Insert at head",
        complexity: "O(1)",
        code: `function insertAtHead(head, value) {\n  const node = new Node(value);\n  node.next = head;\n  return node; // new head\n}`,
      },
      {
        name: "Insert at tail",
        complexity: "O(n)",
        code: `function insertAtTail(head, value) {\n  const node = new Node(value);\n  if (!head) return node;\n  let cur = head;\n  while (cur.next) cur = cur.next;\n  cur.next = node;\n  return head;\n}`,
      },
      {
        name: "Delete a value",
        complexity: "O(n)",
        code: `function deleteValue(head, value) {\n  if (!head) return null;\n  if (head.value === value) return head.next;\n  let cur = head;\n  while (cur.next && cur.next.value !== value) cur = cur.next;\n  if (cur.next) cur.next = cur.next.next;\n  return head;\n}`,
      },
      {
        name: "Traverse",
        complexity: "O(n)",
        code: `let cur = head;\nwhile (cur) {\n  console.log(cur.value);\n  cur = cur.next;\n}`,
      },
      {
        name: "Reverse the list",
        complexity: "O(n)",
        code: `function reverse(head) {\n  let prev = null;\n  let cur = head;\n  while (cur) {\n    const next = cur.next;\n    cur.next = prev;\n    prev = cur;\n    cur = next;\n  }\n  return prev; // new head\n}`,
      },
    ],
    useCases: [
      "Implementing stacks, queues, and adjacency lists for graphs",
      "Situations with frequent insertions/deletions where array shifting would be too costly",
      "Undo functionality and browser history (often doubly linked lists)",
    ],
    whenNot:
      "Avoid linked lists when you need fast random access by index, or when memory overhead per node (extra pointer) matters — arrays are more cache-friendly and memory-efficient for pure sequential storage.",
    advantages: [
      "Dynamic size — grows and shrinks without needing to reallocate or copy the whole structure",
      "O(1) insertion and deletion once you have a reference to the node, no shifting required",
      "No wasted pre-allocated space, unlike an oversized array",
    ],
    disadvantages: [
      "No random access — reaching the k-th element always takes O(n)",
      "Extra memory per node for the pointer(s), and worse cache locality than an array since nodes can live anywhere in memory",
      "Reversing, searching, or traversing backward (in a singly linked list) is more work than the array equivalent",
    ],
  },

  stacks: {
    name: "Stacks",
    color: "#6366f1",
    definition:
      "A stack is a linear data structure that follows the LIFO principle — Last In, First Out. Elements are added and removed from the same end, called the 'top' of the stack. Think of a stack of plates: you can only add or remove the topmost plate.",
    complexity: [
      { op: "Push", time: "O(1)", note: "Add to top" },
      { op: "Pop", time: "O(1)", note: "Remove from top" },
      { op: "Peek / Top", time: "O(1)", note: "View top without removing" },
      { op: "Search", time: "O(n)", note: "Must pop through elements" },
    ],
    space: "O(n)",
    operations: [
      {
        name: "Push",
        complexity: "O(1)",
        code: `const stack = [];\nstack.push(10); // [10]\nstack.push(20); // [10, 20]`,
      },
      {
        name: "Pop",
        complexity: "O(1)",
        code: `const top = stack.pop(); // removes and returns 20\n// stack is now [10]`,
      },
      {
        name: "Peek",
        complexity: "O(1)",
        code: `const top = stack[stack.length - 1]; // 10, without removing`,
      },
      {
        name: "isEmpty",
        complexity: "O(1)",
        code: `const isEmpty = stack.length === 0;`,
      },
      {
        name: "Balanced parentheses (classic use)",
        complexity: "O(n)",
        code: `function isBalanced(str) {\n  const stack = [];\n  const pairs = { ")": "(", "]": "[", "}": "{" };\n  for (const ch of str) {\n    if ("([{".includes(ch)) stack.push(ch);\n    else if (")]}".includes(ch)) {\n      if (stack.pop() !== pairs[ch]) return false;\n    }\n  }\n  return stack.length === 0;\n}`,
      },
    ],
    useCases: [
      "Function call management — the call stack tracks active function calls in every program",
      "Undo/redo functionality in editors",
      "Expression evaluation and syntax parsing (balanced brackets, postfix/infix conversion)",
      "Depth-first search (DFS) traversal, either via recursion (implicit stack) or an explicit stack",
      "Browser back-button history",
    ],
    whenNot:
      "Avoid a stack when you need access to elements other than the top, or when processing order matters as FIFO instead of LIFO — use a queue instead.",
    advantages: [
      "All core operations (push, pop, peek) run in O(1)",
      "Simple to implement on top of either an array or a linked list",
      "Naturally models nested/recursive structures — matching parentheses, function calls, undo history",
    ],
    disadvantages: [
      "No access to elements other than the top without popping through everything above them",
      "Fixed-capacity array-backed stacks can overflow if not resized dynamically",
    ],
  },

  queues: {
    name: "Queues",
    color: "#f59e0b",
    definition:
      "A queue is a linear data structure that follows the FIFO principle — First In, First Out. Elements are added at the 'rear' and removed from the 'front', just like a line of people waiting — whoever joined first gets served first.",
    complexity: [
      { op: "Enqueue", time: "O(1)", note: "Add to rear" },
      { op: "Dequeue", time: "O(1)*", note: "*O(n) with naive array shift; O(1) with a proper implementation" },
      { op: "Peek / Front", time: "O(1)", note: "View front without removing" },
      { op: "Search", time: "O(n)", note: "Must traverse" },
    ],
    space: "O(n)",
    operations: [
      {
        name: "Enqueue",
        complexity: "O(1)",
        code: `const queue = [];\nqueue.push(10); // [10]\nqueue.push(20); // [10, 20]`,
      },
      {
        name: "Dequeue (naive array)",
        complexity: "O(n) — shift() reindexes",
        code: `const front = queue.shift(); // removes and returns 10\n// queue is now [20]`,
      },
      {
        name: "Dequeue (efficient, index-based)",
        complexity: "O(1) amortized",
        code: `// Track a front pointer instead of shifting the array\nlet frontIndex = 0;\nfunction dequeue(queue) {\n  return queue[frontIndex++];\n}`,
      },
      {
        name: "Peek",
        complexity: "O(1)",
        code: `const front = queue[0]; // view without removing`,
      },
      {
        name: "BFS traversal (classic use)",
        complexity: "O(V + E)",
        code: `function bfs(graph, start) {\n  const visited = new Set([start]);\n  const queue = [start];\n  const order = [];\n  while (queue.length) {\n    const node = queue.shift();\n    order.push(node);\n    for (const neighbor of graph[node]) {\n      if (!visited.has(neighbor)) {\n        visited.add(neighbor);\n        queue.push(neighbor);\n      }\n    }\n  }\n  return order;\n}`,
      },
    ],
    useCases: [
      "Breadth-first search (BFS) traversal of trees and graphs",
      "Task scheduling and job queues (print spoolers, request handling in servers)",
      "Managing requests in a shared resource system, like CPU scheduling",
      "Buffering data streams (video/audio buffering, IO buffers)",
    ],
    whenNot:
      "Avoid a queue when you need LIFO order (use a stack) or when priority — not arrival order — should determine processing order (use a priority queue/heap instead).",
    advantages: [
      "Enqueue and dequeue both run in O(1) with a proper implementation",
      "Naturally preserves fairness — first come, first served — which matches many real-world processes directly",
      "Essential for level-order/BFS traversal of trees and graphs",
    ],
    disadvantages: [
      "No random access to elements in the middle",
      "A naive array-based dequeue (using shift()) is O(n) — needs a circular buffer or front-pointer trick to stay O(1)",
    ],
  },

  trees: {
    name: "Trees",
    color: "#10b981",
    definition:
      "A tree is a hierarchical, non-linear data structure made of nodes connected by edges, with one node designated as the root. Every node (except the root) has exactly one parent and can have zero or more children. A Binary Search Tree (BST) — the most commonly taught variant — additionally guarantees that for every node, all values in its left subtree are smaller and all values in its right subtree are larger.",
    complexity: [
      { op: "Access / Search", time: "O(log n)*", note: "*O(n) worst case if unbalanced" },
      { op: "Insertion", time: "O(log n)*", note: "*O(n) worst case if unbalanced" },
      { op: "Deletion", time: "O(log n)*", note: "*O(n) worst case if unbalanced" },
    ],
    space: "O(n)",
    operations: [
      {
        name: "Node structure",
        complexity: "—",
        code: `class TreeNode {\n  constructor(value) {\n    this.value = value;\n    this.left = null;\n    this.right = null;\n  }\n}`,
      },
      {
        name: "Insert (BST)",
        complexity: "O(log n) avg",
        code: `function insert(root, value) {\n  if (!root) return new TreeNode(value);\n  if (value < root.value) root.left = insert(root.left, value);\n  else root.right = insert(root.right, value);\n  return root;\n}`,
      },
      {
        name: "Search (BST)",
        complexity: "O(log n) avg",
        code: `function search(root, value) {\n  if (!root || root.value === value) return root;\n  return value < root.value\n    ? search(root.left, value)\n    : search(root.right, value);\n}`,
      },
      {
        name: "In-order traversal (sorted output for BST)",
        complexity: "O(n)",
        code: `function inorder(root, result = []) {\n  if (!root) return result;\n  inorder(root.left, result);\n  result.push(root.value);\n  inorder(root.right, result);\n  return result;\n}`,
      },
      {
        name: "Pre-order traversal",
        complexity: "O(n)",
        code: `function preorder(root, result = []) {\n  if (!root) return result;\n  result.push(root.value);\n  preorder(root.left, result);\n  preorder(root.right, result);\n  return result;\n}`,
      },
      {
        name: "Height of tree",
        complexity: "O(n)",
        code: `function height(root) {\n  if (!root) return 0;\n  return 1 + Math.max(height(root.left), height(root.right));\n}`,
      },
    ],
    useCases: [
      "Representing hierarchical data — file systems, DOM trees, org charts",
      "Efficient searching and sorted data maintenance (BSTs, balanced trees like AVL/Red-Black)",
      "Database indexing (B-trees and B+ trees power most relational database indexes)",
      "Autocomplete and prefix matching (tries, a specialized tree)",
      "Decision-making structures (decision trees in ML, game trees in AI)",
    ],
    whenNot:
      "Avoid an unbalanced BST when insertions are already sorted or near-sorted — it degenerates into a linked list with O(n) operations. Use a self-balancing tree (AVL, Red-Black) if that's a risk.",
    advantages: [
      "Search, insert, and delete all run in O(log n) on average — much faster than a linked list's O(n)",
      "Maintains sorted order automatically as elements are inserted (in-order traversal yields sorted output)",
      "Naturally models hierarchical relationships that arrays and linked lists can't represent cleanly",
    ],
    disadvantages: [
      "An unbalanced tree degrades to O(n) — worst case looks just like a linked list",
      "More complex to implement correctly than arrays or linked lists, especially deletion and rebalancing",
      "Extra memory overhead per node for left/right (and sometimes parent) pointers",
    ],
  },

  graphs: {
    name: "Graphs",
    color: "#3b82f6",
    definition:
      "A graph is a non-linear data structure consisting of a set of vertices (nodes) connected by edges. Unlike trees, graphs have no single root and can contain cycles. Edges can be directed or undirected, and weighted or unweighted, making graphs the most general and flexible way to represent relationships between entities.",
    complexity: [
      { op: "Add vertex", time: "O(1)", note: "Adjacency list" },
      { op: "Add edge", time: "O(1)", note: "Adjacency list" },
      { op: "BFS / DFS traversal", time: "O(V + E)", note: "V = vertices, E = edges" },
      { op: "Space (adjacency list)", time: "O(V + E)", note: "More efficient for sparse graphs" },
      { op: "Space (adjacency matrix)", time: "O(V²)", note: "Simpler, but wasteful for sparse graphs" },
    ],
    space: "O(V + E) with an adjacency list",
    operations: [
      {
        name: "Adjacency list representation",
        complexity: "—",
        code: `const graph = {\n  A: ["B", "C"],\n  B: ["A", "D"],\n  C: ["A", "D"],\n  D: ["B", "C"],\n};`,
      },
      {
        name: "Add an edge",
        complexity: "O(1)",
        code: `function addEdge(graph, a, b) {\n  graph[a] = graph[a] || [];\n  graph[b] = graph[b] || [];\n  graph[a].push(b);\n  graph[b].push(a); // omit this line for a directed graph\n}`,
      },
      {
        name: "BFS traversal",
        complexity: "O(V + E)",
        code: `function bfs(graph, start) {\n  const visited = new Set([start]);\n  const queue = [start];\n  const order = [];\n  while (queue.length) {\n    const node = queue.shift();\n    order.push(node);\n    for (const n of graph[node]) {\n      if (!visited.has(n)) {\n        visited.add(n);\n        queue.push(n);\n      }\n    }\n  }\n  return order;\n}`,
      },
      {
        name: "DFS traversal",
        complexity: "O(V + E)",
        code: `function dfs(graph, node, visited = new Set(), order = []) {\n  visited.add(node);\n  order.push(node);\n  for (const n of graph[node]) {\n    if (!visited.has(n)) dfs(graph, n, visited, order);\n  }\n  return order;\n}`,
      },
    ],
    useCases: [
      "Social networks — people as vertices, friendships/follows as edges",
      "Maps and navigation systems — locations as vertices, roads as weighted edges (shortest-path algorithms like Dijkstra's)",
      "Recommendation systems — modeling relationships between users and items",
      "Network routing and the structure of the internet itself",
      "Dependency resolution — build systems and package managers use directed graphs to order tasks (topological sort)",
    ],
    whenNot:
      "Avoid a graph when your data is strictly hierarchical with no cycles and a single root — a tree is simpler and more memory-efficient in that case.",
    advantages: [
      "The most flexible structure available — can model virtually any relationship between entities, including cycles",
      "Adjacency lists give efficient O(V + E) space and traversal for sparse, real-world graphs",
      "A huge, well-studied algorithm toolkit exists (shortest path, minimum spanning tree, topological sort, and more)",
    ],
    disadvantages: [
      "More complex to implement and reason about than linear or tree structures",
      "An adjacency matrix wastes O(V²) space on sparse graphs where most vertex pairs aren't connected",
      "Some algorithms (like all-pairs shortest path) can be computationally expensive on large graphs",
    ],
  },
};

export default learnContent;