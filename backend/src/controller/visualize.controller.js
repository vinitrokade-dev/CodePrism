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
  
  // Create a custom console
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
    // Common globals
    setTimeout,
    setInterval,
    clearTimeout,
    clearInterval,
    // Store captured outputs
    __capturedOutputs: outputs
  };
  
  try {
    // Wrap code to capture return value if needed
    const wrappedCode = `
      try {
        ${code}
      } catch (error) {
        console.error('Runtime Error:', error.message);
        console.error(error.stack);
      }
    `;
    
    // Create a new context
    const context = vm.createContext(sandbox);
    
    // Execute the code
    const script = new vm.Script(wrappedCode);
    script.runInContext(context, { timeout: 5000 }); // 5 second timeout
    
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

// Function to execute Python code
async function executePython(code) {
  try {
    // Write code to temp file and execute
    const { stdout, stderr } = await execAsync(`python3 -c "${code.replace(/"/g, '\\"')}"`);
    
    return {
      success: true,
      outputs: stdout ? stdout.split('\n').filter(l => l.trim()) : [],
      errors: stderr ? [stderr] : [],
      fullOutput: stdout || ''
    };
  } catch (error) {
    return {
      success: false,
      outputs: [],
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
    } else if (language === 'python') {
      executionResult = await executePython(code);
    }
    
    console.log('Execution Output:', executionResult.outputs);
    console.log('Execution Errors:', executionResult.errors);

    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) throw new Error("GROQ_API_KEY is not set in environment variables");

    const client = new Groq({ apiKey });

    const prompt = `
You are an expert code visualization engine.

Analyze this ${language} code and return a JSON visualization object.

EXECUTION OUTPUT (real console output from running the code):
${executionResult.fullOutput || 'No console output detected'}

${executionResult.errors.length > 0 ? `ERRORS DURING EXECUTION:\n${executionResult.errors.join('\n')}\n` : ''}

CODE:
${code}

STEP 1 — Detect the PRIMARY visualization type:
- "tree"        → builds/traverses tree, BST, binary tree, trie, heap
- "graph"       → adjacency list/matrix, BFS/DFS on graph, nodes and edges
- "stack"       → stack push/pop, call stack, DFS with stack, bracket matching
- "queue"       → queue enqueue/dequeue, BFS with queue
- "array"       → array sorting/searching, two pointers, sliding window
- "linked_list" → linked list, nodes with next pointer
- "class"       → OOP, class definition, inheritance, methods
- "loop"        → general loops, recursion, basic logic (default fallback)

STEP 2 — Return correct JSON based on detected type.

IMPORTANT: Include the actual console output in your steps where appropriate. The execution output above shows what the code actually printed.

STRICT RULES:
- Return ONLY valid JSON — no markdown, no backticks, no explanation outside JSON
- Choose ONE best-fit type
- Fill ONLY the matching type data field, all others must be null
- For tree nodes: positions will be auto-calculated, just provide parent-child relationships
- For graph nodes: provide x,y coordinates between 50-550 for x and 50-350 for y
- Generate DETAILED steps that trace every meaningful operation in the code
- Include "output" fields in steps that correspond to actual console output
- If the code has console.log statements, map them to the appropriate steps

Return this EXACT structure:
{
  "type": "<tree|graph|stack|queue|array|linked_list|class|loop>",
  "language": "${language}",
  "title": "<short human title of what this code does>",
  "description": "<one sentence what this code does>",

  "tree": null,
  "graph": null,
  "stack": null,
  "queue": null,
  "array": null,
  "linked_list": null,
  "class": null,
  "loop": null
}

If type is "tree", replace the tree null with:
{
  "nodes": [
    { "id": 1, "value": 10, "left": 2, "right": 3 },
    { "id": 2, "value": 5,  "left": 4, "right": 5 },
    { "id": 3, "value": 15, "left": null, "right": null },
    { "id": 4, "value": 3,  "left": null, "right": null },
    { "id": 5, "value": 7,  "left": null, "right": null }
  ],
  "root": 1,
  "steps": [
    { "step": 1, "action": "visit", "nodeId": 1, "highlightEdge": null, "description": "Visit root node 10", "output": null },
    { "step": 2, "action": "compare", "nodeId": 2, "highlightEdge": { "from": 1, "to": 2 }, "description": "10 > 5, traverse left to node 5", "output": "Inserting 5" }
  ]
}

For "loop" type, include console output in steps:
{
  "totalSteps": 5,
  "steps": [
    {
      "step": 1,
      "line": 1,
      "description": "Initialize loop: i = 0, sum = 0",
      "variables": { "i": 0, "sum": 0 },
      "output": null,
      "loopPhase": "init"
    },
    {
      "step": 2,
      "line": 2,
      "description": "Check condition: i=0 < 5 → true, enter loop",
      "variables": { "i": 0, "sum": 0 },
      "output": "Current iteration: 0",
      "loopPhase": "condition"
    },
    {
      "step": 3,
      "line": 3,
      "description": "Execute body: sum = sum + i = 0 + 0 = 0",
      "variables": { "i": 0, "sum": 0 },
      "output": null,
      "loopPhase": "body"
    }
  ]
}
`;

    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.1,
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
    const rawData = parsed[parsed.type] || null;
    let steps = [];

    if (parsed.type === "tree")        steps = rawData?.steps || [];
    else if (parsed.type === "graph")  steps = rawData?.steps || [];
    else if (parsed.type === "stack")  steps = rawData?.operations || [];
    else if (parsed.type === "queue")  steps = rawData?.operations || [];
    else if (parsed.type === "array")  steps = rawData?.steps || [];
    else if (parsed.type === "linked_list") steps = rawData?.steps || [];
    else if (parsed.type === "loop")   steps = rawData?.steps || [];
    else if (parsed.type === "class")  steps = [];

    // Add real execution output to the response
    return res.status(200).json({
      success: true,
      type: parsed.type,
      language: parsed.language,
      title: parsed.title,
      description: parsed.description,
      data: rawData,
      steps,
      executionOutput: executionResult.outputs,  // Send real console output to frontend
      executionErrors: executionResult.errors,
    });

  } catch (error) {
    console.error("Visualize Error:", error);
    if (error instanceof SyntaxError) {
      return res.status(500).json({
        success: false,
        message: "AI returned invalid JSON. Please try again.",
      });
    }
    return res.status(500).json({ success: false, message: "Server error" });
  }
};

// Optional: Add a test endpoint
export const testExecution = async (req, res) => {
  try {
    const { code, language } = req.body;
    
    let result;
    if (language === 'javascript') {
      result = await executeJavaScript(code);
    } else if (language === 'python') {
      result = await executePython(code);
    } else {
      return res.status(400).json({ error: 'Unsupported language' });
    }
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};