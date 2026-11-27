#!/usr/bin/env node
// Claude Code PreToolUse hook: blocks reading, editing, writing, or printing .env files.
let raw = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => { raw += chunk; });
process.stdin.on("end", () => {
  let input = {};
  try { input = JSON.parse(raw || "{}"); } catch (_) {}
  // Claude Code sends { tool_input: { file_path | notebook_path | path | command } }.
  const args = (typeof input.tool_input === "object" && input.tool_input !== null) ? input.tool_input : {};
  const pathArg = String(args.file_path || args.notebook_path || args.path || "");
  const cmdArg = String(args.command || "");
  const envFileRe = /(^|[\\/])\.env(\.|$)/i;
  let reason = "";
  if (pathArg && envFileRe.test(pathArg)) {
    reason = "Access to .env files is blocked by project workflow rules (env-guard).";
  } else if (cmdArg && /(^|\s|["'`/\\])\.env(\.[a-zA-Z0-9_-]+)?(\s|["'`]|$)/.test(cmdArg) && !/git\s+ls-files/.test(cmdArg)) {
    reason = "Shell commands referencing .env files are blocked by project workflow rules (env-guard).";
  }
  // Print nothing to allow, so normal permission prompts still apply.
  if (reason) {
    process.stdout.write(JSON.stringify({
      hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: reason }
    }));
  }
});
