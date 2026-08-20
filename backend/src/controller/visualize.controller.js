import Groq from "groq-sdk";
import dotenv from "dotenv";
import { exec } from 'child_process';
import { promisify } from 'util';
import vm from 'vm';

const execAsync = promisify(exec);
dotenv.config();

// Function to execute JavaScript and capture console output
async function executeJavaScript(code) {
  const outputs = [];
  const errors = [];
  
  const sandbox = {
    console: {
      log: (...args) => {
        const output = args.join(' ');
        outputs.push(output);
      },
      error: (...args) => {
        const output = 'ERROR: ' + args.join(' ');
        outputs.push(output);
        errors.push(output);
      },
      warn: (...args) => {
        const output = 'WARNING: ' + args.join(' ');
        outputs.push(output);
      },
      info: (...args) => {
        const output = args.join(' ');
        outputs.push(output);
      }
    },
    setTimeout,
    setInterval,
    clearTimeout,
    clearInterval,
    __capturedOutputs: outputs
  };
  
  try {
    const wrappedCode = `try {${code}
      } catch (error) {
        console.error('Runtime Error:', error.message);
        console.error(error.stack);
      };`
    const context = vm.createContext(sandbox);
    const script = new vm.Script(wrappedCode);
    script.runInContext(context, { timeout: 5000 });
    
    return {
      success: true,
      outputs: outputs,
      errors: errors,
      fullOutput: outputs.join('\n')
    };
  } catch (error) {
    return {
      success: false,
      outputs: outputs,
      errors: [error.message],
      fullOutput: `Execution Error: ${error.message}`
    };
  }
}
export const visualizeCode = async (req, res) => {
  try {
    const { code, language } = req.body;

    if (!code || !language) {
      return res.status(400).json({
        success: false,
        message: "Code and language are required",
      });
    }

    // Execute the code to capture real console output
    let executionResult = { outputs: [], errors: [], fullOutput: '' };
    
    if (language === 'javascript' || language === 'typescript') {
      executionResult = await executeJavaScript(code);
    }
    
    console.log('Execution Output:', executionResult.outputs);

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) throw new Error("GROQ_API_KEY is not set");

    const client = new Groq({ apiKey });

    const prompt = `
You are an expert code visualization engine. Analyze this ${language} code and return a JSON visualization object.

EXECUTION OUTPUT (real console output):
${executionResult.fullOutput || 'No console output detected'}

CODE:
${code}

IMPORTANT RULES:
1. The "type" field MUST be EXACTLY one of these 8 strings — do not invent new ones, do not use synonyms: "tree", "graph", "stack", "queue", "array", "linked_list", "class", "loop"
   - Binary search, linear search, two-pointer, sliding-window, and any other array-scanning/searching algorithm → type "array". Represent low/high/mid/left/right/target as named entries in "pointers", and "highlightIndices" for the current comparison.
   - Sets (unordered_set, HashSet), maps/dictionaries (unordered_map, HashMap, dict) → type "array". Represent current contents as "arrayState" (one entry per key or "key:value" string), "highlightIndices" for the element being inserted/looked up/erased.
   - Priority queues / heaps → type "array". Represent the heap's array/list form as "arrayState", "highlightIndices" for the element being compared or swapped during heapify.
   - Deques (double-ended queues) → type "queue". Use "queueState" as normal; note in "description" when an operation happens at the front vs the back.
   - 2D arrays / matrices / grids → type "array". Represent "arrayState" as an array of arrays (one sub-array per row), "highlightIndices" as [row, col] pairs for the current cell being processed.
   - Recursion, dynamic programming (memoization tables, DP arrays) → type "array" if using a 1D/2D array to store subproblem results (represent the DP table the same way as arrays/matrices above), otherwise type "loop" if it's pure recursive branching without a table.
   - Tries (prefix trees) → type "tree".
   - Union-Find / Disjoint Set → type "array". Represent the parent array as "arrayState", "highlightIndices" for the elements being unioned or find-searched.
   - String manipulation problems (reversal, palindrome check, substring search) → type "array", treating each character as one array element.
2. For ARRAY visualizations: Create step-by-step sorting/searching animations with proper highlightIndices and pointers
3. For GRAPH: Provide x,y coordinates for ALL nodes between 50-550 (x) and 50-250 (y)
4. For STACK: Show each push/pop operation with proper stackState array
5. For QUEUE: Show each enqueue/dequeue operation with proper queueState array
6. For LINKED_LIST: Show traversal steps with highlightId and pointerLabel
7. For TREE: Show insertion/traversal steps with nodeId and highlightEdge
8. Include detailed variables in each step
9. Map console.log output to appropriate steps

Return ONLY valid JSON. No markdown, no backticks.

{
  "type": "array",
  "language": "${language}",
  "title": "Array Sorting Visualization",
  "description": "Step-by-step bubble sort",
  "data": {
    "initial": [5, 3, 8, 1, 9],
    "steps": [
      {
        "step": 1,
        "arrayState": [5, 3, 8, 1, 9],
        "highlightIndices": [0, 1],
        "pointers": { "i": 0, "j": 1 },
        "description": "Compare 5 and 3",
        "swapped": false,
        "output": null,
        "variables": { "i": 0, "j": 1, "temp": null }
      },
      {
        "step": 2,
        "arrayState": [3, 5, 8, 1, 9],
        "highlightIndices": [0, 1],
        "pointers": { "i": 0, "j": 1 },
        "description": "5 > 3 → swap",
        "swapped": true,
        "output": "Swapped 5 and 3",
        "variables": { "i": 0, "j": 1, "temp": 5 }
      }
    ]
  }
}

For a BINARY SEARCH example, use type "array" like this:
{
  "type": "array",
  "language": "${language}",
  "title": "Binary Search",
  "description": "Step-by-step binary search for target value",
  "data": {
    "initial": [1, 3, 5, 7, 9, 11, 13],
    "steps": [
      {
        "step": 1,
        "arrayState": [1, 3, 5, 7, 9, 11, 13],
        "highlightIndices": [3],
        "pointers": { "low": 0, "high": 6, "mid": 3 },
        "description": "Check middle element at index 3 (value 7)",
        "output": null,
        "variables": { "low": 0, "high": 6, "mid": 3, "target": 11 }
      },
      {
        "step": 2,
        "arrayState": [1, 3, 5, 7, 9, 11, 13],
        "highlightIndices": [5],
        "pointers": { "low": 4, "high": 6, "mid": 5 },
        "description": "Target > 7, search right half. New mid at index 5 (value 11)",
        "output": "Found match",
        "variables": { "low": 4, "high": 6, "mid": 5, "target": 11 }
      }
    ]
  }
}

For GRAPH type, provide proper coordinates:
{
  "type": "graph",
  "language": "${language}",
  "title": "Graph Traversal",
  "description": "BFS/DFS visualization",
  "data": {
    "nodes": [
      { "id": 1, "label": "A", "x": 300, "y": 50 },
      { "id": 2, "label": "B", "x": 150, "y": 150 },
      { "id": 3, "label": "C", "x": 450, "y": 150 },
      { "id": 4, "label": "D", "x": 100, "y": 250 },
      { "id": 5, "label": "E", "x": 300, "y": 250 },
      { "id": 6, "label": "F", "x": 500, "y": 250 }
    ],
    "edges": [
      { "from": 1, "to": 2, "directed": false },
      { "from": 1, "to": 3, "directed": false },
      { "from": 2, "to": 4, "directed": false },
      { "from": 2, "to": 5, "directed": false },
      { "from": 3, "to": 5, "directed": false },
      { "from": 3, "to": 6, "directed": false }
    ],
    "steps": [
      {
        "step": 1,
        "visitedNodes": [1],
        "currentEdge": null,
        "queue": [1],
        "description": "Start BFS at node A",
        "output": "Starting at A",
        "variables": { "queue": [1], "visited": [1] }
      },
      {
        "step": 2,
        "visitedNodes": [1, 2],
        "currentEdge": { "from": 1, "to": 2 },
        "queue": [2, 3],
        "description": "Visit neighbor B",
        "output": "Visiting B",
        "variables": { "queue": [2, 3], "visited": [1, 2] }
      }
    ]
  }
}
For SETS/HASHMAPS built incrementally (like unordered_set, HashSet), each array element must be its own SEPARATE string — never concatenate values together into one string:
{
  "type": "array",
  "language": "${language}",
  "title": "Building a Set",
  "description": "Inserting elements one by one into an unordered_set",
  "data": {
    "initial": [],
    "steps": [
      {
        "step": 1,
        "arrayState": ["100"],
        "highlightIndices": [0],
        "pointers": {},
        "description": "Insert 100 into set",
        "output": null,
        "variables": { "x": 100 }
      },
      {
        "step": 2,
        "arrayState": ["100", "4"],
        "highlightIndices": [1],
        "pointers": {},
        "description": "Insert 4 into set",
        "output": null,
        "variables": { "x": 4 }
      },
      {
        "step": 3,
        "arrayState": ["100", "4", "200"],
        "highlightIndices": [2],
        "pointers": {},
        "description": "Insert 200 into set",
        "output": null,
        "variables": { "x": 200 }
      }
    ]
  }
}
NOTICE: "arrayState" is an ARRAY of separate string entries, one per element — it is NEVER a single concatenated string like "1004200". Each element is its own array index.
Return ONLY valid JSON. No markdown, no backticks.
`

    const response = await client.chat.completions.create({
      model: "openai/gpt-oss-120b",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.1,
      response_format:{type:"json_object"},
      max_tokens: 4000,
    });

    const rawText = response.choices[0].message.content.trim();
    const cleanText = rawText
      .replace(/^```json\n?/, "")
      .replace(/^```\n?/, "")
      .replace(/\n?```$/, "")
      .trim();

    const parsed = JSON.parse(cleanText);

    if (!parsed.type) {
      return res.status(500).json({ success: false, message: "AI could not detect code type" });
    }

    // Normalize steps for frontend
    const rawData = parsed.data || parsed[parsed.type];
    let steps = [];

    if (rawData && rawData.steps) {
      steps = rawData.steps;
    } else if (rawData && rawData.operations) {
      steps = rawData.operations;
    } else {
      steps = [];
    }

    return res.status(200).json({
      success: true,
      type: parsed.type,
      language: parsed.language,
      title: parsed.title,
      description: parsed.description,
      data: rawData,
      steps: steps,
      executionOutput: executionResult.outputs,
      executionErrors: executionResult.errors,
    });

  } catch (error) {
    console.error("Visualize Error:", error);
    return res.status(500).json({ 
      success: false, 
      message: "Server error: " + error.message 
    });
  }
};