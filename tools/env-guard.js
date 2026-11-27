#!/usr/bin/env node
// PreToolUse hook (Antigravity and Claude Code): blocks reading, editing, writing, or printing .env files.
let raw = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => { raw += chunk; });
process.stdin.on("end", () => {
  let input = {};
  try { input = JSON.parse(raw || "{}"); } catch (_) {}
  // Claude Code sends { tool_input: { file_path | path | command } }; Antigravity sends { toolCall: { args: { Path | CommandLine } } }.
  const isClaude = typeof input.tool_input === "object" && input.tool_input !== null;
  const args = isClaude ? input.tool_input : ((input.toolCall || {}).args || {});
  const pathArg = String((isClaude ? (args.file_path || args.notebook_path || args.path) : args.Path) || "");
  const cmdArg = String((isClaude ? args.command : args.CommandLine) || "");
  const envFileRe = /(^|[\\/])\.env(\.|$)/i;
  let reason = "";
  if (pathArg && envFileRe.test(pathArg)) {
    reason = "Access to .env files is blocked by project workflow rules (env-guard).";
  } else if (cmdArg && /(^|\s|["'`/\\])\.env(\.[a-zA-Z0-9_-]+)?(\s|["'`]|$)/.test(cmdArg) && !/git\s+ls-files/.test(cmdArg)) {
    reason = "Shell commands referencing .env files are blocked by project workflow rules (env-guard).";
  }
  if (isClaude) {
    // Claude Code: print nothing to allow, so normal permission prompts still apply.
    if (reason) {
      process.stdout.write(JSON.stringify({
        hookSpecificOutput: { hookEventName: "PreToolUse", permissionDecision: "deny", permissionDecisionReason: reason }
      }));
    }
    return;
  }
  process.stdout.write(JSON.stringify(reason ? { decision: "deny", reason } : { decision: "allow" }));
});
