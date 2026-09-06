import vm from "vm";

// Runs `code` (which must define a function named `functionName`) against
// each test case, calling the function with testCase.input (an array of
// args) and comparing the return value to testCase.expected via deep
// equality. Returns per-case pass/fail plus captured console output.
function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a !== typeof b) return false;
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((v, i) => deepEqual(v, b[i]));
  }
  if (a && b && typeof a === "object") {
    const ak = Object.keys(a), bk = Object.keys(b);
    if (ak.length !== bk.length) return false;
    return ak.every((k) => deepEqual(a[k], b[k]));
  }
  return false;
}

export const runPracticeCode = async (req, res) => {
  try {
    const { code, functionName, testCases } = req.body;

    if (!code || !functionName || !Array.isArray(testCases)) {
      return res.status(400).json({ success: false, message: "code, functionName, and testCases are required" });
    }

    const consoleOutput = [];
    const sandbox = {
      console: {
        log: (...args) => consoleOutput.push(args.map(String).join(" ")),
      },
    };

    const context = vm.createContext(sandbox);

    // Define the user's function inside the sandbox
    try {
      const script = new vm.Script(`${code}\n;typeof ${functionName} === "function"`);
      const isDefined = script.runInContext(context, { timeout: 3000 });
      if (!isDefined) {
        return res.json({
          success: true,
          results: [],
          error: `Function "${functionName}" is not defined. Check your function name matches exactly.`,
        });
      }
    } catch (err) {
      return res.json({
        success: true,
        results: [],
        error: `Syntax error: ${err.message}`,
      });
    }

    const results = testCases.map((tc, i) => {
      try {
        const argsLiteral = JSON.stringify(tc.input);
        const callScript = new vm.Script(`${functionName}(...${argsLiteral})`);
        const actual = callScript.runInContext(context, { timeout: 3000 });
        const hasExpected = tc.expected !== undefined;
        const passed = hasExpected ? deepEqual(actual, tc.expected) : null;
        return { index: i, input: tc.input, expected: tc.expected, actual, passed, error: null };
      } catch (err) {
        return { index: i, input: tc.input, expected: tc.expected, actual: null, passed: false, error: err.message };
      }
    });

    const allPassed = results.every((r) => r.passed !== false);

    res.json({
      success: true,
      allPassed,
      results,
      consoleOutput,
    });
  } catch (err) {
    console.error("runPracticeCode error:", err.message);
    res.status(500).json({ success: false, message: "Failed to run code" });
  }
};