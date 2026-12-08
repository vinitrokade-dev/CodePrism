// =========================================================================
// LEARN CONTENT — theory data for the Learn section.
// Each entry: definition, complexity table, operations (with code), use
// cases, and when-not-to-use notes. Keys match dataStructures[].key in
// HomePage so clicking a homepage card jumps straight to the right topic.
// =========================================================================

// Place the provided diagram at: front end/src/assets/array-importance.png
import arrayImportanceImg from "../assets/Array importance.png";

const learnContent = {
  arrays: {
    name: "Arrays",
    color: "#7c3aed",
    beginnerExplanation: `Imagine a row of numbered lockers at a gym, all lined up right next to each other with no gaps. Locker 0, locker 1, locker 2, and so on. If someone tells you "go get whatever is in locker 3," you walk straight there — you don't have to open lockers 0, 1, and 2 first to find it. That's exactly what an array is: a row of storage slots sitting right next to each other in memory, each with its own number (called an index), and you can jump straight to any slot instantly just by knowing its number.

**Why does "right next to each other" matter?**
This is the single most important idea to understand about arrays, and it's the reason they behave the way they do. When you create an array, the computer doesn't scatter its elements randomly around memory — it reserves one continuous, unbroken block. Element 0 sits at some memory address, element 1 sits immediately after it, element 2 right after that, and so on. Because of this, the computer can calculate exactly where element \`i\` lives with simple math: \`address of element i = starting address + (i × size of each element)\`. No searching required — that's why reading \`arr[500000]\` takes exactly the same tiny amount of time as reading \`arr[0]\`. This is called O(1), or "constant time" access, and it's the array's superpower.

**Why can't you just insert something in the middle for free?**
Going back to the locker analogy: imagine all 20 lockers are full, and you need to squeeze a new item into locker 5's position. Since there's no gap, you'd have to shift the item in locker 5 to locker 6, locker 6's item to locker 7, locker 7's to locker 8, and so on, all the way to the end, just to free up space at locker 5. That's exactly what happens when you insert into the middle of an array — every element after the insertion point has to physically move over by one slot in memory. If you have a million elements and insert near the start, that's potentially a million shifts. This is why array insertion/deletion in the middle costs O(n) time — it scales with the size of the array.

**What about adding to the very end?**
That's usually cheap — if there's already free space reserved at the end of the block (which dynamic arrays like JavaScript arrays or Python lists keep as a buffer), you just drop the new value into that free slot. No shifting needed. That's why \`array.push()\` is fast (O(1) on average) while \`array.splice(0, 0, x)\` (inserting at the front) is slow (O(n)).

**What happens when the array is full and you still want to add more?**
This only matters for languages with fixed-size arrays (like raw arrays in C), but it's worth understanding conceptually because JavaScript/Python arrays handle it automatically behind the scenes. When a dynamic array runs out of its reserved space, the language quietly does something clever: it allocates a brand new, bigger block of memory somewhere else (usually double the size), copies every existing element over to the new block, and then throws away the old block. This copy operation is O(n), but it doesn't happen every single time you add an element — only occasionally, when the array is genuinely full. Averaged out over many additions, this makes \`push()\` "amortized O(1)" — meaning it's usually instant, with an occasional slightly-slower resize hidden underneath.

**A concrete walkthrough**
Say you have \`arr = [10, 20, 30]\` and you run \`arr.push(40)\`. If there's spare capacity, the array becomes \`[10, 20, 30, 40]\` instantly — 40 is just written into the next available memory slot. Now say you instead run \`arr.splice(1, 0, 15)\` to insert 15 at index 1. The computer has to: move 30 from index 2 to index 3, move 20 from index 1 to index 2, and finally write 15 into index 1. The array becomes \`[10, 15, 20, 30]\` — but notice it took three separate memory operations instead of one, purely because of where the insertion happened.

**Common beginner mistakes to watch for**
- Confusing "array" with "list" conceptually — in many high-level languages (JavaScript, Python), what's called an "array" or "list" is actually a *dynamic* array that automatically resizes for you, unlike a raw fixed-size array in C or Java.
- Assuming insertion is always fast just because arrays are fast to read — read speed (O(1)) and insertion speed (O(1) at the end, O(n) elsewhere) are two completely different things.
- Forgetting that array indices start at 0, not 1 — the first element is \`arr[0]\`, and the last element of an array with \`n\` items is \`arr[n-1]\`, not \`arr[n]\`.`,
    diagramSvg: `<svg viewBox="0 0 420 140" style="width:100%;max-width:420px">
      <text x="10" y="20" font-size="12" fill="#6b7280" font-weight="700">CONTIGUOUS MEMORY</text>
      ${[10, 20, 30, 40].map((v, i) => `
        <rect x="${20 + i * 90}" y="35" width="70" height="50" rx="6" fill="#7c3aed15" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="${55 + i * 90}" y="66" font-size="16" font-weight="700" text-anchor="middle" fill="#1f2937">${v}</text>
        <text x="${55 + i * 90}" y="102" font-size="11" fill="#6b7280" text-anchor="middle">index ${i}</text>
        <text x="${55 + i * 90}" y="116" font-size="10" fill="#9ca3af" text-anchor="middle">addr 0x${(100 + i * 4).toString(16)}</text>
      `).join("")}
    </svg>`,
    definition: [
      "An array is a linear collection of elements stored in contiguous memory locations.",
      "Each element can be accessed directly using its index — no need to traverse from the start.",
      "Because memory is one continuous block, the address of any element can be computed instantly: base address + (index × element size).",
      "This gives constant-time, O(1), access to any position in the array.",
      "The trade-off: resizing the array or inserting/deleting in the middle is less flexible, since it can require shifting elements or reallocating memory.",
    ],
    extraDiagrams: [
      {
        caption: "Why arrays matter — one array vs. many separate variables",
        html: `<img src="${arrayImportanceImg}" alt="Importance of Array" style="width:100%;max-width:520px;border-radius:10px"/>`,
      },
    ],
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
    variants: [
      { name: "Static Array", desc: "Fixed size determined at creation (e.g., C's int arr[10]). Fastest, but can't grow." },
      { name: "Dynamic Array", desc: "Grows automatically by reallocating a larger block when full (JS arrays, Python lists, C++ std::vector, Java ArrayList)." },
      { name: "Multidimensional Array", desc: "An array of arrays — used for matrices, grids, and image data (2D/3D arrays)." },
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
    variants: [
      { name: "Singly Linked List", desc: "Each node points only to the next node. Simple, memory-efficient, but can't be traversed backward." },
      { name: "Doubly Linked List", desc: "Each node holds pointers to both the next AND previous node — enables backward traversal at the cost of extra memory per node." },
      { name: "Circular Linked List", desc: "The last node points back to the first, forming a loop — useful for round-robin scheduling and cyclic buffers." },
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
    variants: [
      { name: "Array-based Stack", desc: "Backed by a fixed or dynamic array. Simple and cache-friendly, but a fixed-size version can overflow." },
      { name: "Linked-list-based Stack", desc: "Each push/pop creates or removes a node at the head. Naturally dynamic in size, no overflow risk." },
      { name: "Min/Max Stack", desc: "An augmented stack that also tracks the minimum or maximum element seen so far in O(1), using a secondary auxiliary stack." },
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
    variants: [
      { name: "Simple Queue", desc: "Standard FIFO — enqueue at rear, dequeue from front." },
      { name: "Circular Queue", desc: "The rear wraps back to the front once space frees up, avoiding the wasted space of a naive array queue." },
      { name: "Priority Queue", desc: "Elements are dequeued by priority rather than arrival order — typically implemented with a heap, giving O(log n) insert/remove." },
      { name: "Deque (Double-Ended Queue)", desc: "Allows insertion and removal from both ends, generalizing both stacks and queues." },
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
    variants: [
      { name: "Binary Search Tree (BST)", desc: "Left subtree values < node < right subtree values. O(log n) average, but can degrade to O(n) if unbalanced." },
      { name: "AVL Tree", desc: "A self-balancing BST that rebalances after every insert/delete, guaranteeing O(log n) worst case." },
      { name: "Red-Black Tree", desc: "Another self-balancing BST, used internally in Java's TreeMap and C++'s std::map — slightly less strict balancing than AVL for faster inserts." },
      { name: "Heap", desc: "A complete binary tree where each parent is smaller (min-heap) or larger (max-heap) than its children — the basis of priority queues." },
      { name: "Trie (Prefix Tree)", desc: "A tree specialized for storing strings, where each path from root represents a prefix — powers autocomplete and spell-check." },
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
    variants: [
      { name: "Directed Graph (Digraph)", desc: "Edges have a direction — A→B doesn't imply B→A. Used for dependency graphs, web page links." },
      { name: "Undirected Graph", desc: "Edges are bidirectional — if A connects to B, B connects to A. Used for social networks, road maps." },
      { name: "Weighted Graph", desc: "Each edge carries a cost/weight — used in shortest-path problems like Dijkstra's algorithm." },
      { name: "Cyclic vs Acyclic (DAG)", desc: "A cyclic graph contains loops; a Directed Acyclic Graph (DAG) has none — DAGs are used in task scheduling and topological sort." },
    ],
  },

  strings: {
    name: "Strings",
    color: "#ec4899",
    diagramSvg: `<svg viewBox="0 0 380 110" style="width:100%;max-width:380px">
      <text x="10" y="20" font-size="12" fill="#6b7280" font-weight="700">STRING = ARRAY OF CHARACTERS</text>
      ${["H", "E", "L", "L", "O"].map((c, i) => `
        <rect x="${20 + i * 65}" y="35" width="55" height="50" rx="6" fill="#ec489915" stroke="#ec4899" stroke-width="1.5"/>
        <text x="${47 + i * 65}" y="66" font-size="18" font-weight="700" text-anchor="middle" fill="#1f2937">${c}</text>
        <text x="${47 + i * 65}" y="100" font-size="11" fill="#6b7280" text-anchor="middle">${i}</text>
      `).join("")}
    </svg>`,
    definition:
      "A string is a sequence of characters, typically stored as an array of characters under the hood. Strings are technically not a separate primitive data structure in most languages — they're built on arrays — but they deserve dedicated study because of the unique pattern-matching and manipulation problems they generate, especially in text processing and interview settings.",
    complexity: [
      { op: "Access (by index)", time: "O(1)", note: "Same as array access" },
      { op: "Traversal", time: "O(n)", note: "" },
      { op: "Concatenation", time: "O(n)", note: "Creates a new string in most languages (immutable strings)" },
      { op: "Search (substring)", time: "O(n·m) naive", note: "O(n+m) with KMP/Z-algorithm" },
      { op: "Comparison", time: "O(n)", note: "" },
    ],
    space: "O(n)",
    operations: [
      { name: "Traverse & count frequency", complexity: "O(n)", code: `function charFrequency(s) {\n  const freq = {};\n  for (const ch of s) freq[ch] = (freq[ch] || 0) + 1;\n  return freq;\n}` },
      { name: "Check palindrome", complexity: "O(n)", code: `function isPalindrome(s) {\n  let l = 0, r = s.length - 1;\n  while (l < r) {\n    if (s[l] !== s[r]) return false;\n    l++; r--;\n  }\n  return true;\n}` },
      { name: "Reverse a string", complexity: "O(n)", code: `function reverse(s) {\n  return s.split("").reverse().join("");\n}` },
      { name: "Naive substring search", complexity: "O(n·m)", code: `function contains(text, pattern) {\n  for (let i = 0; i <= text.length - pattern.length; i++) {\n    if (text.slice(i, i + pattern.length) === pattern) return true;\n  }\n  return false;\n}` },
    ],
    advantages: [
      "Universally supported and easy to reason about — every language has rich built-in string methods",
      "Naturally maps to real-world text-processing problems (search, parsing, validation)",
    ],
    disadvantages: [
      "Immutable strings (JS, Python, Java) mean every modification creates a new string — repeated concatenation in a loop is O(n²) unless a mutable buffer is used",
      "Naive pattern matching is slow (O(n·m)) — real search engines and text editors need KMP, Z-algorithm, or Rabin-Karp for large text",
    ],
    variants: [
      { name: "Mutable String / StringBuilder", desc: "Java's StringBuilder, C++'s std::string — avoid the O(n²) cost of repeated concatenation." },
      { name: "Rope", desc: "A tree-based string structure used by text editors for efficient insertion/deletion in huge documents." },
      { name: "Suffix Array / Suffix Tree", desc: "Precomputed structures enabling very fast substring queries — used in bioinformatics and search engines." },
    ],
    useCases: [
      "Text search and pattern matching (search engines, spell-checkers, DNA sequence matching)",
      "Parsing and validating input (emails, URLs, JSON, compilers reading source code)",
      "Data compression and encoding (Huffman coding operates on character frequency)",
    ],
    whenNot: "Avoid raw string concatenation in a loop for large text — use an array buffer or StringBuilder-equivalent and join once at the end to avoid O(n²) behavior.",
  },

  hashing: {
    name: "Hashing",
    color: "#8b5cf6",
    diagramSvg: `<svg viewBox="0 0 380 160" style="width:100%;max-width:380px">
      <text x="10" y="20" font-size="12" fill="#6b7280" font-weight="700">HASH FUNCTION → BUCKET</text>
      <rect x="20" y="35" width="90" height="36" rx="6" fill="#8b5cf615" stroke="#8b5cf6" stroke-width="1.5"/>
      <text x="65" y="58" font-size="13" font-weight="700" text-anchor="middle" fill="#1f2937">"apple"</text>
      <line x1="110" y1="53" x2="150" y2="53" stroke="#8b5cf6" stroke-width="1.5" marker-end="url(#arrH)"/>
      <rect x="150" y="35" width="70" height="36" rx="6" fill="#8b5cf625" stroke="#8b5cf6" stroke-width="1.5"/>
      <text x="185" y="58" font-size="12" font-weight="700" text-anchor="middle" fill="#1f2937">hash()</text>
      <line x1="220" y1="53" x2="260" y2="53" stroke="#8b5cf6" stroke-width="1.5" marker-end="url(#arrH)"/>
      <text x="270" y="58" font-size="13" fill="#1f2937">→ bucket 2</text>
      ${[0, 1, 2, 3, 4].map(i => `
        <rect x="${20 + i * 66}" y="95" width="56" height="40" rx="6" fill="${i === 2 ? '#8b5cf625' : '#8b5cf610'}" stroke="#8b5cf6" stroke-width="1.5"/>
        <text x="${48 + i * 66}" y="119" font-size="12" text-anchor="middle" fill="#6b7280">${i}</text>
      `).join("")}
      <defs><marker id="arrH" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="#8b5cf6"/></marker></defs>
    </svg>`,
    definition:
      "Hashing is a technique that maps data (keys) to fixed-size values (hash codes) via a hash function, allowing near-constant-time lookup, insertion, and deletion. It's the foundation behind hash tables, hash maps, and hash sets — arguably the single most useful tool for turning an O(n) search into an O(1) one.",
    complexity: [
      { op: "Insert", time: "O(1) average", note: "O(n) worst case with many collisions" },
      { op: "Search", time: "O(1) average", note: "O(n) worst case" },
      { op: "Delete", time: "O(1) average", note: "O(n) worst case" },
    ],
    space: "O(n)",
    operations: [
      { name: "Insert / lookup with a Map", complexity: "O(1) avg", code: `const map = new Map();\nmap.set("apple", 3);\nconsole.log(map.get("apple")); // 3` },
      { name: "Frequency counting", complexity: "O(n)", code: `function frequency(arr) {\n  const map = new Map();\n  for (const x of arr) map.set(x, (map.get(x) || 0) + 1);\n  return map;\n}` },
      { name: "Two Sum using a hash map", complexity: "O(n)", code: `function twoSum(nums, target) {\n  const seen = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const need = target - nums[i];\n    if (seen.has(need)) return [seen.get(need), i];\n    seen.set(nums[i], i);\n  }\n}` },
    ],
    advantages: [
      "O(1) average-case lookup, insert, and delete — dramatically faster than linear search through an array",
      "Extremely versatile — powers sets, maps, caches, and de-duplication in almost every real application",
    ],
    disadvantages: [
      "Worst-case O(n) if many keys collide into the same bucket (rare with a good hash function, but possible)",
      "No inherent ordering — iterating a hash map does not guarantee sorted or insertion order (though some languages now preserve insertion order)",
      "Requires extra memory overhead compared to a plain array for the same data",
    ],
    variants: [
      { name: "Separate Chaining", desc: "Each bucket holds a linked list of all keys that hash to it — simple, handles collisions gracefully." },
      { name: "Open Addressing (Linear/Quadratic Probing)", desc: "On collision, probe for the next free slot in the array itself, rather than using a separate list." },
      { name: "Double Hashing", desc: "Uses a second hash function to compute the probe sequence, spreading collisions more evenly than linear probing." },
    ],
    useCases: [
      "Fast lookups — caches, dictionaries, symbol tables in compilers",
      "Duplicate detection and counting problems (frequency maps, Two Sum, anagram grouping)",
      "Database indexing for equality lookups",
    ],
    whenNot: "Avoid hashing when you need sorted order or range queries (e.g., 'give me all keys between X and Y') — a balanced BST or sorted structure fits those needs better.",
  },

  recursion: {
    name: "Recursion",
    color: "#0ea5e9",
    diagramSvg: `<svg viewBox="0 0 300 220" style="width:100%;max-width:300px">
      <text x="10" y="20" font-size="12" fill="#6b7280" font-weight="700">CALL STACK</text>
      ${["factorial(3)", "factorial(2)", "factorial(1)"].map((label, i) => `
        <rect x="40" y="${35 + i * 45}" width="220" height="36" rx="6" fill="#0ea5e915" stroke="#0ea5e9" stroke-width="1.5"/>
        <text x="150" y="${58 + i * 45}" font-size="13" font-weight="700" text-anchor="middle" fill="#1f2937">${label}</text>
      `).join("")}
      <text x="150" y="190" font-size="11" fill="#6b7280" text-anchor="middle">base case reached → unwinds back up, multiplying</text>
    </svg>`,
    definition:
      "Recursion is a technique where a function calls itself to solve smaller instances of the same problem, until it reaches a base case that can be answered directly. Every recursive call is pushed onto the call stack, and results are combined as calls return — making recursion a natural implicit stack.",
    complexity: [
      { op: "Time (general)", time: "Depends on recursion tree", note: "Often T(n) = a·T(n/b) + f(n) — solved via the Master Theorem" },
      { op: "Space", time: "O(depth)", note: "One stack frame per active call — risks stack overflow if too deep" },
    ],
    space: "O(depth of recursion)",
    operations: [
      { name: "Factorial (base case + recursive case)", complexity: "O(n)", code: `function factorial(n) {\n  if (n <= 1) return 1; // base case\n  return n * factorial(n - 1); // recursive case\n}` },
      { name: "Fibonacci (naive, exponential)", complexity: "O(2^n)", code: `function fib(n) {\n  if (n <= 1) return n;\n  return fib(n - 1) + fib(n - 2);\n}` },
      { name: "Fibonacci with memoization", complexity: "O(n)", code: `function fibMemo(n, memo = {}) {\n  if (n <= 1) return n;\n  if (memo[n] !== undefined) return memo[n];\n  return memo[n] = fibMemo(n - 1, memo) + fibMemo(n - 2, memo);\n}` },
    ],
    advantages: [
      "Naturally expresses divide-and-conquer and tree/graph traversal problems more cleanly than iterative code",
      "Often shorter and easier to reason about for problems with a recursive mathematical definition",
    ],
    disadvantages: [
      "Every call adds a stack frame — deep recursion risks a stack overflow that an equivalent loop wouldn't hit",
      "Naive recursion can repeat the same subproblem many times (like plain Fibonacci) — needs memoization to avoid exponential blowup",
      "Generally slower than an equivalent loop due to function-call overhead",
    ],
    variants: [
      { name: "Direct Recursion", desc: "A function calls itself directly (the standard case, like factorial)." },
      { name: "Indirect Recursion", desc: "Function A calls function B, which calls function A again." },
      { name: "Tail Recursion", desc: "The recursive call is the very last operation — some languages optimize this into a loop automatically (JS engines generally do not)." },
    ],
    useCases: [
      "Tree and graph traversal (DFS is naturally recursive)",
      "Divide-and-conquer algorithms (merge sort, quick sort, binary search)",
      "Backtracking problems (permutations, N-Queens, Sudoku)",
    ],
    whenNot: "Avoid recursion for simple linear iteration over large datasets where a loop achieves the same result without stack-depth risk or function-call overhead.",
  },

  backtracking: {
    name: "Backtracking",
    color: "#d946ef",
    diagramSvg: `<svg viewBox="0 0 300 180" style="width:100%;max-width:300px">
      <text x="10" y="20" font-size="12" fill="#6b7280" font-weight="700">CHOOSE → EXPLORE → UN-CHOOSE</text>
      <line x1="150" y1="45" x2="90" y2="100" stroke="#d1d5db" stroke-width="1.5"/>
      <line x1="150" y1="45" x2="210" y2="100" stroke="#d1d5db" stroke-width="1.5"/>
      <line x1="210" y1="100" x2="180" y2="150" stroke="#d1d5db" stroke-width="1.5" stroke-dasharray="3,3"/>
      <line x1="210" y1="100" x2="240" y2="150" stroke="#d1d5db" stroke-width="1.5"/>
      <circle cx="150" cy="35" r="20" fill="#d946ef15" stroke="#d946ef" stroke-width="1.5"/>
      <text x="150" y="40" font-size="11" font-weight="700" text-anchor="middle" fill="#1f2937">start</text>
      <circle cx="90" cy="100" r="20" fill="#d946ef15" stroke="#d946ef" stroke-width="1.5"/>
      <text x="90" y="105" font-size="14" font-weight="700" text-anchor="middle" fill="#1f2937">✓</text>
      <circle cx="210" cy="100" r="20" fill="#d946ef15" stroke="#d946ef" stroke-width="1.5"/>
      <text x="210" y="105" font-size="11" font-weight="700" text-anchor="middle" fill="#1f2937">try</text>
      <circle cx="180" cy="155" r="18" fill="#fef2f2" stroke="#ef4444" stroke-width="1.5"/>
      <text x="180" y="160" font-size="14" font-weight="700" text-anchor="middle" fill="#ef4444">✗</text>
      <circle cx="240" cy="155" r="18" fill="#d946ef15" stroke="#d946ef" stroke-width="1.5"/>
      <text x="240" y="160" font-size="14" font-weight="700" text-anchor="middle" fill="#1f2937">✓</text>
      <text x="180" y="180" font-size="9" fill="#ef4444" text-anchor="middle">pruned branch</text>
    </svg>`,
    definition:
      "Backtracking is a refinement of recursion used to solve constraint-satisfaction problems by incrementally building candidates, and abandoning ('backtracking' from) a candidate as soon as it's determined it cannot lead to a valid solution. It systematically explores a state-space tree using the pattern: choose → explore → un-choose.",
    complexity: [
      { op: "Time (general)", time: "O(b^d)", note: "b = branching factor, d = depth of state-space tree — often exponential, pruning reduces it in practice" },
      { op: "Space", time: "O(d)", note: "Depth of the recursion stack" },
    ],
    space: "O(depth of the decision tree)",
    operations: [
      { name: "Generate all subsets", complexity: "O(2^n)", code: `function subsets(nums) {\n  const result = [];\n  function backtrack(start, path) {\n    result.push([...path]);\n    for (let i = start; i < nums.length; i++) {\n      path.push(nums[i]);\n      backtrack(i + 1, path); // explore\n      path.pop(); // undo — the "backtrack" step\n    }\n  }\n  backtrack(0, []);\n  return result;\n}` },
      { name: "Generate all permutations", complexity: "O(n!)", code: `function permute(nums, path = [], used = new Set(), result = []) {\n  if (path.length === nums.length) { result.push([...path]); return result; }\n  for (const n of nums) {\n    if (used.has(n)) continue;\n    used.add(n); path.push(n);\n    permute(nums, path, used, result);\n    used.delete(n); path.pop();\n  }\n  return result;\n}` },
    ],
    advantages: [
      "Systematically explores every valid possibility without missing solutions, unlike a purely greedy approach",
      "Pruning invalid branches early makes it far more efficient in practice than pure brute force",
    ],
    disadvantages: [
      "Worst-case time is exponential — can be very slow on problems with weak pruning opportunities",
      "Easy to get wrong without careful 'undo' logic — forgetting to backtrack a choice corrupts later branches",
    ],
    variants: [
      { name: "Constraint Satisfaction", desc: "Backtracking with explicit validity checks at each step, like Sudoku or N-Queens." },
      { name: "Branch and Bound", desc: "An optimization variant that also tracks a best-known solution, pruning branches that can't beat it." },
    ],
    useCases: [
      "Combinatorial generation (subsets, permutations, combinations)",
      "Constraint-satisfaction puzzles (N-Queens, Sudoku, graph coloring)",
      "Pathfinding in mazes (Rat in a Maze)",
    ],
    whenNot: "Avoid backtracking when a greedy or dynamic-programming approach can solve the problem directly without needing to explore the full decision tree — backtracking is a last resort for genuinely combinatorial problems.",
  },

  bst: {
    name: "Binary Search Tree (BST)",
    color: "#16a34a",
    diagramSvg: `<svg viewBox="0 0 300 180" style="width:100%;max-width:300px">
      <text x="10" y="20" font-size="12" fill="#6b7280" font-weight="700">LEFT &lt; NODE &lt; RIGHT</text>
      <line x1="150" y1="45" x2="90" y2="100" stroke="#d1d5db" stroke-width="1.5"/>
      <line x1="150" y1="45" x2="210" y2="100" stroke="#d1d5db" stroke-width="1.5"/>
      <circle cx="150" cy="35" r="22" fill="#16a34a15" stroke="#16a34a" stroke-width="1.5"/>
      <text x="150" y="40" font-size="14" font-weight="700" text-anchor="middle" fill="#1f2937">30</text>
      <circle cx="90" cy="100" r="20" fill="#16a34a15" stroke="#16a34a" stroke-width="1.5"/>
      <text x="90" y="105" font-size="13" font-weight="700" text-anchor="middle" fill="#1f2937">15</text>
      <circle cx="210" cy="100" r="20" fill="#16a34a15" stroke="#16a34a" stroke-width="1.5"/>
      <text x="210" y="105" font-size="13" font-weight="700" text-anchor="middle" fill="#1f2937">45</text>
      <text x="110" y="75" font-size="12" fill="#16a34a" font-weight="700">&lt;</text>
      <text x="185" y="75" font-size="12" fill="#16a34a" font-weight="700">&gt;</text>
      <text x="150" y="160" font-size="11" fill="#6b7280" text-anchor="middle">In-order traversal: 15, 30, 45 (sorted)</text>
    </svg>`,
    definition:
      "A Binary Search Tree is a binary tree where every node follows the BST property: all values in the left subtree are smaller than the node, and all values in the right subtree are larger. This ordering enables efficient search, insertion, and deletion, and an in-order traversal always yields values in sorted order.",
    complexity: [
      { op: "Search", time: "O(log n) avg", note: "O(n) worst case if the tree is unbalanced (skewed)" },
      { op: "Insert", time: "O(log n) avg", note: "O(n) worst case" },
      { op: "Delete", time: "O(log n) avg", note: "O(n) worst case" },
      { op: "Find min/max", time: "O(log n) avg", note: "Leftmost/rightmost node" },
    ],
    space: "O(n)",
    operations: [
      { name: "Insert", complexity: "O(log n) avg", code: `function insert(root, val) {\n  if (!root) return { val, left: null, right: null };\n  if (val < root.val) root.left = insert(root.left, val);\n  else root.right = insert(root.right, val);\n  return root;\n}` },
      { name: "Search", complexity: "O(log n) avg", code: `function search(root, val) {\n  if (!root || root.val === val) return root;\n  return val < root.val ? search(root.left, val) : search(root.right, val);\n}` },
      { name: "Find minimum (leftmost node)", complexity: "O(log n) avg", code: `function findMin(root) {\n  while (root.left) root = root.left;\n  return root.val;\n}` },
      { name: "Validate BST property", complexity: "O(n)", code: `function isValidBST(node, min = -Infinity, max = Infinity) {\n  if (!node) return true;\n  if (node.val <= min || node.val >= max) return false;\n  return isValidBST(node.left, min, node.val) && isValidBST(node.right, node.val, max);\n}` },
    ],
    advantages: [
      "In-order traversal gives sorted output for free",
      "Efficient O(log n) search, insert, and delete when reasonably balanced",
      "Simpler to implement than self-balancing variants while still much faster than a linked list for search",
    ],
    disadvantages: [
      "Degrades to O(n) — effectively a linked list — if elements are inserted in sorted order without rebalancing",
      "No guaranteed balance, unlike AVL or Red-Black trees",
    ],
    variants: [
      { name: "Plain BST", desc: "No self-balancing — simplest form, vulnerable to degeneration." },
      { name: "AVL Tree", desc: "Self-balances after every insert/delete via rotations, guaranteeing O(log n) worst case." },
      { name: "Red-Black Tree", desc: "A looser self-balancing scheme than AVL, used in Java's TreeMap and C++'s std::map for faster average inserts." },
    ],
    useCases: [
      "Maintaining a sorted, dynamically-changing dataset (leaderboards, sorted dictionaries)",
      "Range queries (find all values between X and Y)",
      "Implementing ordered maps and sets in standard libraries",
    ],
    whenNot: "Avoid a plain BST when insertion order might already be sorted or near-sorted — use a self-balancing variant (AVL/Red-Black) to guarantee O(log n) regardless of insertion order.",
  },

  heap: {
    name: "Heap / Priority Queue",
    color: "#f97316",
    diagramSvg: `<svg viewBox="0 0 320 210" style="width:100%;max-width:320px">
      <text x="10" y="16" font-size="12" fill="#6b7280" font-weight="700">MIN-HEAP (array-backed)</text>
      <line x1="160" y1="40" x2="100" y2="90" stroke="#d1d5db" stroke-width="1.5"/>
      <line x1="160" y1="40" x2="220" y2="90" stroke="#d1d5db" stroke-width="1.5"/>
      <circle cx="160" cy="32" r="20" fill="#f9731615" stroke="#f97316" stroke-width="1.5"/>
      <text x="160" y="37" font-size="13" font-weight="700" text-anchor="middle" fill="#1f2937">2</text>
      <circle cx="100" cy="95" r="20" fill="#f9731615" stroke="#f97316" stroke-width="1.5"/>
      <text x="100" y="100" font-size="13" font-weight="700" text-anchor="middle" fill="#1f2937">5</text>
      <circle cx="220" cy="95" r="20" fill="#f9731615" stroke="#f97316" stroke-width="1.5"/>
      <text x="220" y="100" font-size="13" font-weight="700" text-anchor="middle" fill="#1f2937">8</text>
      ${[2, 5, 8].map((v, i) => `
        <rect x="${40 + i * 90}" y="150" width="70" height="36" rx="6" fill="#f9731610" stroke="#f97316" stroke-width="1.5"/>
        <text x="${75 + i * 90}" y="173" font-size="13" font-weight="700" text-anchor="middle" fill="#1f2937">${v}</text>
        <text x="${75 + i * 90}" y="200" font-size="10" fill="#6b7280" text-anchor="middle">index ${i}</text>
      `).join("")}
    </svg>`,
    definition:
      "A heap is a complete binary tree that satisfies the heap property: in a min-heap, every parent is smaller than or equal to its children (the smallest element is always at the root); in a max-heap, every parent is larger. Because a heap is always complete, it's typically stored efficiently as a plain array rather than with explicit node pointers. Heaps are the standard way to implement a priority queue.",
    complexity: [
      { op: "Peek (min/max)", time: "O(1)", note: "Always at the root/array index 0" },
      { op: "Insert", time: "O(log n)", note: "Bubble up after insertion" },
      { op: "Extract min/max", time: "O(log n)", note: "Bubble down after removing the root" },
      { op: "Build heap from array", time: "O(n)", note: "Faster than n inserts due to how heapify works bottom-up" },
    ],
    space: "O(n)",
    operations: [
      { name: "Parent/child index math (array-backed heap)", complexity: "O(1)", code: `const parent = (i) => Math.floor((i - 1) / 2);\nconst left = (i) => 2 * i + 1;\nconst right = (i) => 2 * i + 2;` },
      { name: "Insert (bubble up)", complexity: "O(log n)", code: `function insert(heap, val) {\n  heap.push(val);\n  let i = heap.length - 1;\n  while (i > 0 && heap[parent(i)] > heap[i]) {\n    [heap[i], heap[parent(i)]] = [heap[parent(i)], heap[i]];\n    i = parent(i);\n  }\n}` },
      { name: "Extract min (bubble down)", complexity: "O(log n)", code: `function extractMin(heap) {\n  const min = heap[0];\n  const last = heap.pop();\n  if (heap.length > 0) {\n    heap[0] = last;\n    let i = 0;\n    while (true) {\n      let smallest = i, l = left(i), r = right(i);\n      if (l < heap.length && heap[l] < heap[smallest]) smallest = l;\n      if (r < heap.length && heap[r] < heap[smallest]) smallest = r;\n      if (smallest === i) break;\n      [heap[i], heap[smallest]] = [heap[smallest], heap[i]];\n      i = smallest;\n    }\n  }\n  return min;\n}` },
    ],
    advantages: [
      "O(1) access to the min/max element at any time — ideal for 'give me the smallest/largest' queries",
      "O(log n) insert and extract are efficient even for large datasets",
      "Powers heap sort, an in-place O(n log n) sorting algorithm",
    ],
    disadvantages: [
      "No efficient search for an arbitrary element — finding a specific value is O(n)",
      "Not fully sorted — only the root is guaranteed to be the min/max; the rest of the array has no strict order",
    ],
    variants: [
      { name: "Min-Heap", desc: "Root is always the smallest element — used for 'find the K smallest' problems and Dijkstra's algorithm." },
      { name: "Max-Heap", desc: "Root is always the largest element — used for 'find the K largest' problems." },
      { name: "Binomial / Fibonacci Heap", desc: "More advanced heap variants with faster amortized decrease-key operations, used in some shortest-path implementations." },
    ],
    useCases: [
      "Priority queues — task scheduling, Dijkstra's shortest path algorithm",
      "Top-K problems (K largest/smallest elements, K closest points)",
      "Median-finding in a data stream (using two heaps)",
    ],
    whenNot: "Avoid a heap when you need to search for arbitrary elements or need a fully sorted structure at all times — a balanced BST or sorted array fits those needs better.",
  },

  trie: {
    name: "Trie (Prefix Tree)",
    color: "#0891b2",
    diagramSvg: `<svg viewBox="0 0 300 190" style="width:100%;max-width:300px">
      <text x="10" y="16" font-size="12" fill="#6b7280" font-weight="700">"CAT" AND "CAR" SHARE PREFIX "CA"</text>
      <line x1="60" y1="45" x2="60" y2="90" stroke="#d1d5db" stroke-width="1.5"/>
      <line x1="60" y1="90" x2="60" y2="135" stroke="#d1d5db" stroke-width="1.5"/>
      <line x1="60" y1="135" x2="30" y2="165" stroke="#d1d5db" stroke-width="1.5"/>
      <line x1="60" y1="135" x2="90" y2="165" stroke="#d1d5db" stroke-width="1.5"/>
      <circle cx="60" cy="35" r="18" fill="#0891b215" stroke="#0891b2" stroke-width="1.5"/>
      <text x="60" y="40" font-size="10" text-anchor="middle" fill="#1f2937">root</text>
      <circle cx="60" cy="95" r="18" fill="#0891b215" stroke="#0891b2" stroke-width="1.5"/>
      <text x="60" y="100" font-size="13" font-weight="700" text-anchor="middle" fill="#1f2937">C</text>
      <circle cx="60" cy="140" r="18" fill="#0891b215" stroke="#0891b2" stroke-width="1.5"/>
      <text x="60" y="145" font-size="13" font-weight="700" text-anchor="middle" fill="#1f2937">A</text>
      <circle cx="30" cy="170" r="16" fill="#0891b225" stroke="#0891b2" stroke-width="1.5"/>
      <text x="30" y="175" font-size="12" font-weight="700" text-anchor="middle" fill="#1f2937">T</text>
      <circle cx="90" cy="170" r="16" fill="#0891b225" stroke="#0891b2" stroke-width="1.5"/>
      <text x="90" y="175" font-size="12" font-weight="700" text-anchor="middle" fill="#1f2937">R</text>
    </svg>`,
    definition:
      "A trie is a tree-based data structure specialized for storing and retrieving strings efficiently, especially by prefix. Each node represents a single character, and a path from the root to a node spells out a prefix. Nodes are marked to indicate the end of a complete word, allowing very fast prefix and whole-word lookups.",
    complexity: [
      { op: "Insert", time: "O(L)", note: "L = length of the word being inserted" },
      { op: "Search (word)", time: "O(L)", note: "" },
      { op: "Search (prefix)", time: "O(L)", note: "Same cost as searching a word" },
    ],
    space: "O(total characters across all inserted words)",
    operations: [
      { name: "Trie node structure", complexity: "—", code: `class TrieNode {\n  constructor() {\n    this.children = {};\n    this.isEndOfWord = false;\n  }\n}` },
      { name: "Insert a word", complexity: "O(L)", code: `function insert(root, word) {\n  let node = root;\n  for (const ch of word) {\n    if (!node.children[ch]) node.children[ch] = new TrieNode();\n    node = node.children[ch];\n  }\n  node.isEndOfWord = true;\n}` },
      { name: "Search for a whole word", complexity: "O(L)", code: `function search(root, word) {\n  let node = root;\n  for (const ch of word) {\n    if (!node.children[ch]) return false;\n    node = node.children[ch];\n  }\n  return node.isEndOfWord;\n}` },
      { name: "Check if any word starts with a prefix", complexity: "O(L)", code: `function startsWith(root, prefix) {\n  let node = root;\n  for (const ch of prefix) {\n    if (!node.children[ch]) return false;\n    node = node.children[ch];\n  }\n  return true;\n}` },
    ],
    advantages: [
      "Prefix and whole-word lookups run in O(L), independent of how many words are stored — much faster than scanning a list of strings",
      "Naturally supports autocomplete by walking down from a prefix's ending node",
      "Shared prefixes are stored only once, saving space when many words share common beginnings",
    ],
    disadvantages: [
      "Can use significantly more memory than a hash set for storing the same words, especially with sparse branching",
      "Less commonly built into standard libraries — usually needs a custom implementation",
    ],
    variants: [
      { name: "Standard Trie", desc: "One child pointer per possible character — simple, but can waste memory with sparse branching." },
      { name: "Compressed Trie (Radix Tree)", desc: "Merges chains of single-child nodes into one edge labeled with a substring, saving memory." },
      { name: "Binary Trie", desc: "Used for bitwise problems — stores numbers bit by bit to answer maximum-XOR-pair queries efficiently." },
    ],
    useCases: [
      "Autocomplete and typeahead search suggestions",
      "Spell checkers (checking if a word exists, suggesting corrections)",
      "IP routing tables (longest prefix matching)",
    ],
    whenNot: "Avoid a trie when you only need simple existence checks for a fixed set of strings with no prefix requirements — a hash set is simpler and often more memory-efficient in that case.",
  },

  graph_algorithms: {
    name: "Graph Algorithms",
    color: "#2563eb",
    diagramSvg: `<svg viewBox="0 0 300 190" style="width:100%;max-width:300px">
      <text x="10" y="16" font-size="12" fill="#6b7280" font-weight="700">WEIGHTED SHORTEST PATH</text>
      <line x1="60" y1="80" x2="150" y2="40" stroke="#d1d5db" stroke-width="1.5"/>
      <line x1="150" y1="40" x2="240" y2="80" stroke="#d1d5db" stroke-width="1.5"/>
      <line x1="60" y1="80" x2="150" y2="140" stroke="#d1d5db" stroke-width="1.5"/>
      <line x1="150" y1="140" x2="240" y2="80" stroke="#d1d5db" stroke-width="1.5"/>
      <text x="95" y="55" font-size="11" fill="#2563eb" font-weight="700">4</text>
      <text x="200" y="55" font-size="11" fill="#2563eb" font-weight="700">3</text>
      <text x="90" y="120" font-size="11" fill="#2563eb" font-weight="700">7</text>
      <text x="200" y="120" font-size="11" fill="#2563eb" font-weight="700">2</text>
      <circle cx="60" cy="80" r="20" fill="#2563eb15" stroke="#2563eb" stroke-width="1.5"/>
      <text x="60" y="85" font-size="13" font-weight="700" text-anchor="middle" fill="#1f2937">A</text>
      <circle cx="150" cy="40" r="20" fill="#2563eb15" stroke="#2563eb" stroke-width="1.5"/>
      <text x="150" y="45" font-size="13" font-weight="700" text-anchor="middle" fill="#1f2937">B</text>
      <circle cx="150" cy="140" r="20" fill="#2563eb15" stroke="#2563eb" stroke-width="1.5"/>
      <text x="150" y="145" font-size="13" font-weight="700" text-anchor="middle" fill="#1f2937">C</text>
      <circle cx="240" cy="80" r="20" fill="#2563eb15" stroke="#2563eb" stroke-width="1.5"/>
      <text x="240" y="85" font-size="13" font-weight="700" text-anchor="middle" fill="#1f2937">D</text>
      <text x="150" y="175" font-size="10" fill="#6b7280" text-anchor="middle">Shortest A→D: A-B-D = 7 (vs A-C-D = 9)</text>
    </svg>`,
    definition:
      "Beyond basic traversal (BFS/DFS), graphs support a rich family of algorithms for finding shortest paths, minimum connecting structures, and dependency orderings. These algorithms are essential for problems involving networks, maps, scheduling, and optimization — and are among the most frequently tested topics in technical interviews.",
    complexity: [
      { op: "Dijkstra (shortest path, non-negative weights)", time: "O((V+E) log V)", note: "Using a min-heap" },
      { op: "Bellman-Ford (handles negative weights)", time: "O(V·E)", note: "Slower than Dijkstra but more general" },
      { op: "Floyd-Warshall (all-pairs shortest path)", time: "O(V³)", note: "Good for dense graphs, small V" },
      { op: "Kruskal's MST", time: "O(E log E)", note: "Sort edges + Union-Find" },
      { op: "Topological Sort", time: "O(V + E)", note: "DFS-based or Kahn's algorithm (BFS-based)" },
    ],
    space: "O(V + E)",
    operations: [
      { name: "Dijkstra's shortest path (simplified)", complexity: "O((V+E) log V)", code: `function dijkstra(graph, start) {\n  const dist = { [start]: 0 };\n  const visited = new Set();\n  const pq = [[0, start]]; // [distance, node]\n  while (pq.length) {\n    pq.sort((a, b) => a[0] - b[0]);\n    const [d, node] = pq.shift();\n    if (visited.has(node)) continue;\n    visited.add(node);\n    for (const [neighbor, weight] of graph[node] || []) {\n      const nd = d + weight;\n      if (dist[neighbor] === undefined || nd < dist[neighbor]) {\n        dist[neighbor] = nd;\n        pq.push([nd, neighbor]);\n      }\n    }\n  }\n  return dist;\n}` },
      { name: "Topological sort (Kahn's algorithm)", complexity: "O(V + E)", code: `function topoSort(graph, numNodes) {\n  const inDegree = new Array(numNodes).fill(0);\n  for (const node in graph) for (const n of graph[node]) inDegree[n]++;\n  const queue = [];\n  for (let i = 0; i < numNodes; i++) if (inDegree[i] === 0) queue.push(i);\n  const order = [];\n  while (queue.length) {\n    const node = queue.shift();\n    order.push(node);\n    for (const n of graph[node] || []) if (--inDegree[n] === 0) queue.push(n);\n  }\n  return order;\n}` },
      { name: "Union-Find (Disjoint Set)", complexity: "~O(1) amortized", code: `class UnionFind {\n  constructor(n) { this.parent = Array.from({length: n}, (_, i) => i); }\n  find(x) { return this.parent[x] === x ? x : (this.parent[x] = this.find(this.parent[x])); }\n  union(a, b) { this.parent[this.find(a)] = this.find(b); }\n}` },
    ],
    advantages: [
      "Covers real-world optimization problems directly — navigation, network routing, scheduling",
      "Union-Find with path compression gives near-constant-time connectivity checks, extremely efficient for large graphs",
    ],
    disadvantages: [
      "Many algorithms (Floyd-Warshall, Bellman-Ford) don't scale well to very large graphs",
      "Choosing the wrong algorithm for the graph's properties (e.g., using Dijkstra with negative weights) silently gives wrong answers",
    ],
    variants: [
      { name: "Single-Source Shortest Path", desc: "Dijkstra (non-negative weights) or Bellman-Ford (handles negative weights, detects negative cycles)." },
      { name: "All-Pairs Shortest Path", desc: "Floyd-Warshall — computes shortest paths between every pair of nodes at once." },
      { name: "Minimum Spanning Tree", desc: "Prim's or Kruskal's algorithm — connects all nodes with minimum total edge weight, no cycles." },
      { name: "Strongly Connected Components", desc: "Kosaraju's or Tarjan's algorithm — finds groups of nodes all mutually reachable from each other." },
    ],
    useCases: [
      "GPS navigation and shortest-route finding (Dijkstra, A*)",
      "Network design and infrastructure planning (Minimum Spanning Tree)",
      "Build systems and task scheduling with dependencies (Topological Sort)",
      "Detecting cycles and connectivity in social networks (Union-Find)",
    ],
    whenNot: "Avoid heavyweight algorithms like Floyd-Warshall on very large sparse graphs — its O(V³) cost becomes impractical; use Dijkstra per source or a sparse-graph-optimized approach instead.",
  },
};

export default learnContent;