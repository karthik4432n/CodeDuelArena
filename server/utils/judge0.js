const axios = require("axios");

// Language configurations for Judge0
const LANGUAGE_IDS = {
  javascript: 93, // JavaScript (Node.js 18)
  python: 92,     // Python 3
  cpp: 75,        // C++ (GCC)
  java: 91,       // Java (OpenJDK)
};

/**
 * Parses string test case inputs into JavaScript values.
 * E.g., "[2,7,11,15]\n9" -> [[2,7,11,15], 9]
 */
function parseInputArgs(inputStr) {
  const lines = inputStr.trim().split("\n");
  return lines.map((line) => {
    try {
      return JSON.parse(line.trim());
    } catch (e) {
      const cleaned = line.trim();
      if (
        (cleaned.startsWith('"') && cleaned.endsWith('"')) ||
        (cleaned.startsWith("'") && cleaned.endsWith("'"))
      ) {
        return cleaned.slice(1, -1);
      }
      return cleaned;
    }
  });
}

/**
 * Converts a JS value into a valid Python literal (True/False/None instead of true/false/null).
 */
function toPythonLiteral(val) {
  if (val === null || val === undefined) return "None";
  if (typeof val === "boolean") return val ? "True" : "False";
  if (typeof val === "number") return String(val);
  if (typeof val === "string") return JSON.stringify(val);
  if (Array.isArray(val)) return `[${val.map(toPythonLiteral).join(", ")}]`;
  if (typeof val === "object") {
    const entries = Object.entries(val).map(
      ([k, v]) => `${JSON.stringify(k)}: ${toPythonLiteral(v)}`
    );
    return `{${entries.join(", ")}}`;
  }
  return String(val);
}

/**
 * Extracts the first method signature from a C++ or Java `class Solution`.
 */
function parseSolutionMethod(userCode, lang) {
  const pattern =
    lang === "cpp"
      ? /(?:public:\s*)?([a-zA-Z0-9_<>\[\]\s*&]+?)\s+(\w+)\s*\(([^)]*)\)\s*\{/
      : /(?:public|private|protected)?\s*([a-zA-Z0-9_<>\[\]\s]+?)\s+(\w+)\s*\(([^)]*)\)\s*\{/;
  const match = userCode.match(pattern);
  if (!match) return null;
  const returnType = match[1].trim();
  const methodName = match[2].trim();
  const rawParams = match[3].trim();
  const params = rawParams
    ? rawParams.split(",").map((p) => {
        const parts = p.trim().split(/\s+/);
        const name = parts.pop().replace(/^[&*]+/, "");
        const type = parts.join(" ").replace(/&$/, "").trim();
        return { type, name };
      })
    : [];
  return { returnType, methodName, params };
}

function buildCppWrapper(userCode, args) {
  const sig = parseSolutionMethod(userCode, "cpp");
  if (!sig) return userCode;

  const argDecls = sig.params.map((p, idx) => {
    const val = args[idx];
    if (p.type.includes("vector<int>")) {
      return `vector<int> arg${idx} = {${(val || []).join(", ")}};`;
    }
    if (p.type.includes("vector<char>")) {
      const chars = (val || []).map((c) => `'${String(c).replace(/'/g, "\\'")}'`).join(", ");
      return `vector<char> arg${idx} = {${chars}};`;
    }
    if (p.type.includes("vector<string>")) {
      const strs = (val || []).map((s) => JSON.stringify(String(s))).join(", ");
      return `vector<string> arg${idx} = {${strs}};`;
    }
    if (p.type.includes("string")) {
      return `string arg${idx} = ${JSON.stringify(String(val ?? ""))};`;
    }
    return `int arg${idx} = ${Number(val ?? 0)};`;
  });

  const callArgs = sig.params.map((_, idx) => `arg${idx}`).join(", ");
  let callAndPrint = "";

  if (sig.returnType === "void") {
    callAndPrint = `
    sol.${sig.methodName}(${callArgs});
    cout << "[";
    for (size_t i = 0; i < arg0.size(); ++i) {
        if (i > 0) cout << ",";
        cout << "\\"" << arg0[i] << "\\"";
    }
    cout << "]" << endl;`;
  } else if (sig.returnType.includes("vector<int>")) {
    callAndPrint = `
    auto res = sol.${sig.methodName}(${callArgs});
    cout << "[";
    for (size_t i = 0; i < res.size(); ++i) {
        if (i > 0) cout << ",";
        cout << res[i];
    }
    cout << "]" << endl;`;
  } else if (sig.returnType.includes("vector<string>")) {
    callAndPrint = `
    auto res = sol.${sig.methodName}(${callArgs});
    cout << "[";
    for (size_t i = 0; i < res.size(); ++i) {
        if (i > 0) cout << ",";
        cout << "\\"" << res[i] << "\\"";
    }
    cout << "]" << endl;`;
  } else if (sig.returnType === "bool") {
    callAndPrint = `
    cout << (sol.${sig.methodName}(${callArgs}) ? "true" : "false") << endl;`;
  } else {
    callAndPrint = `
    cout << sol.${sig.methodName}(${callArgs}) << endl;`;
  }

  return `#include <iostream>
#include <vector>
#include <string>
#include <stack>
#include <unordered_map>
#include <unordered_set>
#include <algorithm>
using namespace std;

${userCode}

int main() {
    Solution sol;
    ${argDecls.join("\n    ")}
    ${callAndPrint}
    return 0;
}
`;
}

function buildJavaWrapper(userCode, args) {
  const sig = parseSolutionMethod(userCode, "java");
  if (!sig) return userCode;

  const argDecls = sig.params.map((p, idx) => {
    const val = args[idx];
    if (p.type === "int[]") {
      return `int[] arg${idx} = new int[]{${(val || []).join(", ")}};`;
    }
    if (p.type === "char[]") {
      const chars = (val || []).map((c) => `'${String(c).replace(/'/g, "\\'")}'`).join(", ");
      return `char[] arg${idx} = new char[]{${chars}};`;
    }
    if (p.type === "String") {
      return `String arg${idx} = ${JSON.stringify(String(val ?? ""))};`;
    }
    return `int arg${idx} = ${Number(val ?? 0)};`;
  });

  const callArgs = sig.params.map((_, idx) => `arg${idx}`).join(", ");
  let callAndPrint = "";

  if (sig.returnType === "void") {
    callAndPrint = `
        sol.${sig.methodName}(${callArgs});
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i < arg0.length; i++) {
            if (i > 0) sb.append(",");
            sb.append("\\"").append(arg0[i]).append("\\"");
        }
        sb.append("]");
        System.out.println(sb.toString());`;
  } else if (sig.returnType === "int[]") {
    callAndPrint = `
        int[] res = sol.${sig.methodName}(${callArgs});
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i < res.length; i++) {
            if (i > 0) sb.append(",");
            sb.append(res[i]);
        }
        sb.append("]");
        System.out.println(sb.toString());`;
  } else if (sig.returnType.includes("List<String>")) {
    callAndPrint = `
        List<String> res = sol.${sig.methodName}(${callArgs});
        StringBuilder sb = new StringBuilder("[");
        for (int i = 0; i < res.size(); i++) {
            if (i > 0) sb.append(",");
            sb.append("\\"").append(res.get(i)).append("\\"");
        }
        sb.append("]");
        System.out.println(sb.toString());`;
  } else {
    callAndPrint = `
        System.out.println(sol.${sig.methodName}(${callArgs}));`;
  }

  return `import java.util.*;

${userCode}

public class Main {
    public static void main(String[] args) {
        Solution sol = new Solution();
        ${argDecls.join("\n        ")}
        ${callAndPrint}
    }
}
`;
}

function buildWrappedCode(userCode, language, inputStr) {
  const args = parseInputArgs(inputStr);

  if (language === "javascript") {
    let funcName = "solution";
    const funcMatch = userCode.match(/function\s+(\w+)\s*\(/);
    if (funcMatch && funcMatch[1]) {
      funcName = funcMatch[1];
    } else {
      const arrowMatch = userCode.match(/(?:const|let|var)\s+(\w+)\s*=/);
      if (arrowMatch && arrowMatch[1]) funcName = arrowMatch[1];
    }
    return `
${userCode}
const __args = ${JSON.stringify(args)};
const __res = ${funcName}(...__args);
console.log(JSON.stringify(__res === undefined ? __args[0] : __res));
`;
  }

  if (language === "python") {
    let funcName = "solution";
    const funcMatch = userCode.match(/def\s+(\w+)\s*\(/);
    if (funcMatch && funcMatch[1]) funcName = funcMatch[1];
    const pyArgs = args.map(toPythonLiteral).join(", ");
    return `
${userCode}
import json
__args = [${pyArgs}]
__res = ${funcName}(*__args)
print(json.dumps(__args[0] if __res is None else __res, separators=(",", ":")))
`;
  }

  if (language === "cpp") {
    return buildCppWrapper(userCode, args);
  }

  if (language === "java") {
    return buildJavaWrapper(userCode, args);
  }

  return userCode;
}

// In-memory primary cooldown (10 minutes on 429 quota exhaustion)
const PRIMARY_COOLDOWN_MS = 10 * 60 * 1000;
let primaryCooldownUntil = 0;

/**
 * Builds ordered list of configured Judge0-compatible providers from env vars.
 * A provider counts as configured only if both its URL and key are set.
 */
function getConfiguredProviders() {
  const providers = [];

  const primaryUrl = (process.env.JUDGE0_PRIMARY_URL || "").trim().replace(/\/+$/, "");
  const primaryKey = (process.env.JUDGE0_PRIMARY_KEY || "").trim();
  if (primaryUrl && primaryKey) {
    providers.push({ name: "primary", url: primaryUrl, key: primaryKey });
  }

  const secondaryUrl = (process.env.JUDGE0_SECONDARY_URL || "").trim().replace(/\/+$/, "");
  const secondaryKey = (process.env.JUDGE0_SECONDARY_KEY || "").trim();
  if (secondaryUrl && secondaryKey) {
    providers.push({ name: "secondary", url: secondaryUrl, key: secondaryKey });
  } else {
    const legacyKey = (process.env.RAPIDAPI_KEY || process.env.JUDGE0_API_KEY || "").trim();
    if (legacyKey) {
      const legacyHost = (process.env.RAPIDAPI_HOST || "").trim();
      const legacyUrl = legacyHost ? `https://${legacyHost}` : "https://judge0-ce.p.rapidapi.com";
      providers.push({ name: "secondary", url: legacyUrl.replace(/\/+$/, ""), key: legacyKey });
    }
  }

  return providers;
}

function buildProviderHeaders(provider) {
  const headers = { "content-type": "application/json" };
  try {
    const parsed = new URL(provider.url);
    if (parsed.hostname.includes("rapidapi.com")) {
      headers["x-rapidapi-key"] = provider.key;
      headers["x-rapidapi-host"] = parsed.host;
    } else {
      headers["X-Auth-Token"] = provider.key;
    }
  } catch {
    headers["X-Auth-Token"] = provider.key;
  }
  return headers;
}

function isFallbackEligibleError(err) {
  if (!err.response) return true; // Network error or timeout
  const status = err.response.status;
  return status === 429 || status === 401 || status === 403 || status >= 500;
}

async function submitToProvider(provider, sourceCode, langId, expectedOutput) {
  return axios.post(
    `${provider.url}/submissions?base64_encoded=false&wait=true`,
    {
      source_code: sourceCode,
      language_id: langId,
      expected_output: expectedOutput,
    },
    {
      timeout: 15000,
      headers: buildProviderHeaders(provider),
    }
  );
}

/**
 * Runs code using configured Judge0 providers with automatic fallback.
 */
async function runJudge0(userCode, language, testCases, providers) {
  const langId = LANGUAGE_IDS[language];
  if (!langId) {
    return { success: false, message: `Unsupported language: ${language}` };
  }

  const results = [];
  let passedCount = 0;

  for (let i = 0; i < testCases.length; i++) {
    const tc = testCases[i];
    const codeWithBoilerplate = buildWrappedCode(userCode, language, tc.input);

    let response = null;

    for (let pIdx = 0; pIdx < providers.length; pIdx++) {
      const provider = providers[pIdx];

      // Skip primary if in 10-minute 429 cooldown
      if (provider.name === "primary" && Date.now() < primaryCooldownUntil) {
        continue;
      }

      try {
        response = await submitToProvider(provider, codeWithBoilerplate, langId, tc.output.trim());
        break; // Normal judged response received; do not fall back
      } catch (err) {
        if (!isFallbackEligibleError(err)) {
          // Non-fallback HTTP error (e.g. 400/422) — treat as unavailable without masking
          return {
            success: false,
            message: "Code execution temporarily unavailable",
          };
        }

        const status = err.response?.status;
        if (provider.name === "primary" && status === 429) {
          primaryCooldownUntil = Date.now() + PRIMARY_COOLDOWN_MS;
          if (providers.some((p) => p.name === "secondary")) {
            console.warn("Judge0 primary quota exhausted, using secondary");
          } else {
            console.warn("Judge0 primary quota exhausted");
          }
        } else {
          const reason = status ? `HTTP ${status}` : err.code || "network/timeout error";
          const hasNext = pIdx < providers.length - 1;
          console.warn(
            `Judge0 ${provider.name} failed (${reason})${hasNext ? ", falling back to next provider" : ""}`
          );
        }
      }
    }

    if (!response) {
      return {
        success: false,
        message: "Code execution temporarily unavailable",
      };
    }

    const subData = response.data;
    const statusId = subData.status?.id;
    const stdout = subData.stdout ? subData.stdout.trim() : "";
    const stderr = subData.stderr ? subData.stderr.trim() : "";
    const compileError = subData.compile_output ? subData.compile_output.trim() : "";

    const passed = statusId === 3; // 3 means Accepted
    if (passed) passedCount++;

    results.push({
      testCaseIndex: i,
      input: tc.input,
      expected: tc.output,
      actual: stdout || stderr || compileError || "No output",
      passed,
      error: stderr || compileError || null,
    });
  }

  return {
    success: true,
    totalCases: testCases.length,
    passedCases: passedCount,
    results,
  };
}

/**
 * Main evaluation entry point
 */
exports.evaluateCode = async (userCode, language, problem, testCases) => {
  if (!userCode || !userCode.trim()) {
    return { success: false, message: "Write some code first" };
  }

  const providers = getConfiguredProviders();
  if (providers.length === 0) {
    return { success: false, message: "Code execution is not configured" };
  }

  return await runJudge0(userCode, language, testCases, providers);
};
