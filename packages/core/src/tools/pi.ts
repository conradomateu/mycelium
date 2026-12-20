import type { ToolDescriptor } from "./_types.js";

/**
 * Pi Coding Agent (`@earendil-works/pi-coding-agent`, CLI: `pi`).
 *
 * - Agent home defaults to `~/.pi/agent/`.
 * - MCP: `~/.pi/agent/mcp.json` (`mcpServers` map, standard shape).
 * - Skills: directory bundles `<name>/SKILL.md` under `~/.pi/agent/skills`.
 * - Agents: Markdown profiles under `~/.pi/agent/agents/`.
 * - Commands: Markdown prompt templates under `~/.pi/agent/prompts/`.
 */
export const pi: ToolDescriptor = {
  id: "pi",
  display: { name: "Pi", icon: "pi", color: "#10B981" },
  cli: { command: "pi" },
  detectPath: "~/.pi/agent/settings.json",
  paths: {
    mcp: "~/.pi/agent/mcp.json",
    projectMcp: ".pi/mcp.json",
    skills: "~/.pi/agent/skills",
    projectSkills: ".pi/skills/",
    agents: "~/.pi/agent/agents/",
    projectAgents: ".pi/agents/",
    rules: null,
    hooks: null,
    commands: "~/.pi/agent/prompts/",
    backupDirs: ["~/.pi/agent"],
  },
  mcp: { format: "json", key: "mcpServers", entryShape: "standard" },
  capabilities: ["mcp", "skills", "agents", "commands"],
  enabled: true,
};
