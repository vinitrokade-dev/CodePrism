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
    diagramSvg: `<svg viewBox="0 0 420 140" style="width:100%;max-width:420px">
      <text x="10" y="20" font-size="12" fill="#6b7280" font-weight="700">CONTIGUOUS MEMORY</text>
      ${[10, 20, 30, 40].map((v, i) => `
        <rect x="${20 + i * 90}" y="35" width="70" height="50" rx="6" fill="#7c3aed15" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="${55 + i * 90}" y="66" font-size="16" font-weight="700" text-anchor="middle" fill="#1f2937">${v}</text>
        <text x="${55 + i * 90}" y="102" font-size="11" fill="#6b7280" text-anchor="middle">index ${i}</text>
        <text x="${55 + i * 90}" y="116" font-size="10" fill="#9ca3af" text-anchor="middle">addr 0x${(100 + i * 4).toString(16)}</text>
      `).join("")}
    </svg>`,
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
    demo: {
      type: "array",
      title: "One pass of Bubble Sort",
      data: { initial: [5, 3, 8, 1] },
      steps: [
        { arrayState: [5, 3, 8, 1], highlightIndices: [0, 1], pointers: { i: 0, j: 1 }, description: "Compare 5 and 3" },
        { arrayState: [3, 5, 8, 1], highlightIndices: [0, 1], pointers: { i: 0, j: 1 }, description: "5 > 3 → swap" },
        { arrayState: [3, 5, 8, 1], highlightIndices: [1, 2], pointers: { i: 1, j: 2 }, description: "Compare 5 and 8" },
        { arrayState: [3, 5, 8, 1], highlightIndices: [2, 3], pointers: { i: 2, j: 3 }, description: "Compare 8 and 1" },
        { arrayState: [3, 5, 1, 8], highlightIndices: [2, 3], pointers: { i: 2, j: 3 }, description: "8 > 1 → swap. Pass complete." },
      ],
    },
  },

  linked_lists: {
    name: "Linked Lists",
    color: "#10b981",
    diagramSvg: `<svg viewBox="0 0 460 120" style="width:100%;max-width:460px">
      <text x="10" y="20" font-size="12" fill="#6b7280" font-weight="700">NODES + POINTERS (scattered memory)</text>
      ${[10, 20, 30].map((v, i) => `
        <rect x="${20 + i * 140}" y="40" width="90" height="50" rx="6" fill="#10b98115" stroke="#10b981" stroke-width="1.5"/>
        <line x1="${20 + i * 140 + 55}" y1="40" x2="${20 + i * 140 + 55}" y2="90" stroke="#10b981" stroke-width="1" stroke-dasharray="2,2"/>
        <text x="${20 + i * 140 + 27}" y="70" font-size="15" font-weight="700" text-anchor="middle" fill="#1f2937">${v}</text>
        <text x="${20 + i * 140 + 82}" y="70" font-size="10" fill="#6b7280" text-anchor="middle">next</text>
      `).join("")}
      <line x1="110" y1="65" x2="160" y2="65" stroke="#10b981" stroke-width="1.5" marker-end="url(#arr1)"/>
      <line x1="250" y1="65" x2="300" y2="65" stroke="#10b981" stroke-width="1.5" marker-end="url(#arr1)"/>
      <text x="410" y="70" font-size="12" fill="#9ca3af">→ null</text>
      <defs><marker id="arr1" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#10b981"/></marker></defs>
    </svg>`,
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
    demo: {
      type: "linked_list",
      title: "Traversing a linked list",
      data: { nodes: [{ id: 1, value: 10, next: 2 }, { id: 2, value: 20, next: 3 }, { id: 3, value: 30, next: null }] },
      steps: [
        { highlightId: 1, pointerLabel: "head", description: "Start at the head node (10)" },
        { highlightId: 2, pointerLabel: "cur", description: "Move to next node (20)" },
        { highlightId: 3, pointerLabel: "cur", description: "Move to next node (30) — this is the tail" },
      ],
    },
  },

  stacks: {
    name: "Stacks",
    color: "#6366f1",
    diagramSvg: `<svg viewBox="0 0 260 200" style="width:100%;max-width:260px">
      <text x="10" y="20" font-size="12" fill="#6b7280" font-weight="700">LIFO</text>
      ${[30, 20, 10].map((v, i) => `
        <rect x="60" y="${40 + i * 45}" width="100" height="38" rx="6" fill="#6366f115" stroke="#6366f1" stroke-width="1.5"/>
        <text x="110" y="${64 + i * 45}" font-size="14" font-weight="700" text-anchor="middle" fill="#1f2937">${v}</text>
      `).join("")}
      <text x="175" y="55" font-size="11" fill="#6366f1" font-weight="700">← top</text>
      <line x1="200" y1="10" x2="110" y2="35" stroke="#6366f1" stroke-width="1.5" marker-end="url(#arr2)"/>
      <text x="205" y="12" font-size="10" fill="#6b7280">push</text>
      <defs><marker id="arr2" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#6366f1"/></marker></defs>
    </svg>`,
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
    diagramSvg: `<svg viewBox="0 0 420 130" style="width:100%;max-width:420px">
      <text x="10" y="20" font-size="12" fill="#6b7280" font-weight="700">FIFO</text>
      ${[10, 20, 30].map((v, i) => `
        <rect x="${140 - i * 40}" y="40" width="70" height="50" rx="6" fill="#f59e0b15" stroke="#f59e0b" stroke-width="1.5"/>
        <text x="${175 - i * 40}" y="70" font-size="15" font-weight="700" text-anchor="middle" fill="#1f2937">${v}</text>
      `).join("")}
      <text x="60" y="35" font-size="10" fill="#f59e0b" font-weight="700">front</text>
      <text x="270" y="35" font-size="10" fill="#f59e0b" font-weight="700">rear</text>
      <line x1="10" y1="65" x2="55" y2="65" stroke="#f59e0b" stroke-width="1.5" marker-end="url(#arr3)"/>
      <text x="5" y="90" font-size="10" fill="#6b7280">dequeue</text>
      <line x1="330" y1="65" x2="290" y2="65" stroke="#f59e0b" stroke-width="1.5" marker-end="url(#arr3)"/>
      <text x="300" y="90" font-size="10" fill="#6b7280">enqueue</text>
      <defs><marker id="arr3" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#f59e0b"/></marker></defs>
    </svg>`,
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
    diagramSvg: `<svg viewBox="0 0 300 180" style="width:100%;max-width:300px">
      <text x="10" y="20" font-size="12" fill="#6b7280" font-weight="700">BINARY SEARCH TREE</text>
      <line x1="150" y1="45" x2="90" y2="95" stroke="#d1d5db" stroke-width="1.5"/>
      <line x1="150" y1="45" x2="210" y2="95" stroke="#d1d5db" stroke-width="1.5"/>
      <line x1="90" y1="105" x2="60" y2="150" stroke="#d1d5db" stroke-width="1.5"/>
      <line x1="90" y1="105" x2="120" y2="150" stroke="#d1d5db" stroke-width="1.5"/>
      <circle cx="150" cy="35" r="22" fill="#10b98115" stroke="#10b981" stroke-width="1.5"/>
      <text x="150" y="40" font-size="14" font-weight="700" text-anchor="middle" fill="#1f2937">30</text>
      <circle cx="90" cy="100" r="22" fill="#10b98115" stroke="#10b981" stroke-width="1.5"/>
      <text x="90" y="105" font-size="14" font-weight="700" text-anchor="middle" fill="#1f2937">15</text>
      <circle cx="210" cy="100" r="22" fill="#10b98115" stroke="#10b981" stroke-width="1.5"/>
      <text x="210" y="105" font-size="14" font-weight="700" text-anchor="middle" fill="#1f2937">45</text>
      <circle cx="60" cy="155" r="20" fill="#10b98115" stroke="#10b981" stroke-width="1.5"/>
      <text x="60" y="160" font-size="13" font-weight="700" text-anchor="middle" fill="#1f2937">5</text>
      <circle cx="120" cy="155" r="20" fill="#10b98115" stroke="#10b981" stroke-width="1.5"/>
      <text x="120" y="160" font-size="13" font-weight="700" text-anchor="middle" fill="#1f2937">20</text>
    </svg>`,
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
    diagramSvg: `<svg viewBox="0 0 300 180" style="width:100%;max-width:300px">
      <text x="10" y="20" font-size="12" fill="#6b7280" font-weight="700">VERTICES + EDGES</text>
      <line x1="150" y1="45" x2="70" y2="100" stroke="#d1d5db" stroke-width="1.5"/>
      <line x1="150" y1="45" x2="230" y2="100" stroke="#d1d5db" stroke-width="1.5"/>
      <line x1="70" y1="100" x2="150" y2="150" stroke="#d1d5db" stroke-width="1.5"/>
      <line x1="230" y1="100" x2="150" y2="150" stroke="#d1d5db" stroke-width="1.5"/>
      <line x1="70" y1="100" x2="230" y2="100" stroke="#d1d5db" stroke-width="1.5"/>
      <circle cx="150" cy="35" r="20" fill="#3b82f615" stroke="#3b82f6" stroke-width="1.5"/>
      <text x="150" y="40" font-size="13" font-weight="700" text-anchor="middle" fill="#1f2937">A</text>
      <circle cx="70" cy="100" r="20" fill="#3b82f615" stroke="#3b82f6" stroke-width="1.5"/>
      <text x="70" y="105" font-size="13" font-weight="700" text-anchor="middle" fill="#1f2937">B</text>
      <circle cx="230" cy="100" r="20" fill="#3b82f615" stroke="#3b82f6" stroke-width="1.5"/>
      <text x="230" y="105" font-size="13" font-weight="700" text-anchor="middle" fill="#1f2937">C</text>
      <circle cx="150" cy="150" r="20" fill="#3b82f615" stroke="#3b82f6" stroke-width="1.5"/>
      <text x="150" y="155" font-size="13" font-weight="700" text-anchor="middle" fill="#1f2937">D</text>
    </svg>`,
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