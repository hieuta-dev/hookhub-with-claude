export type Category =
  | "Safety & Security"
  | "Code Quality"
  | "Context & Memory"
  | "Notifications"
  | "Workflow"
  | "Fun"
  | "SDKs"
  | "Collections";

export type HookEntry = {
  repo: `${string}/${string}`;
  name: string;
  category: Category;
  fallbackDescription: string;
};

// The order here is the order on the page. Listing rules: memory/spec/CLAUDE.md.
export const hooks: HookEntry[] = [
  {
    repo: "coo-quack/sensitive-canary",
    name: "Sensitive Canary",
    category: "Safety & Security",
    fallbackDescription:
      "Guards secrets and personal data before they reach the Anthropic API.",
  },
  {
    repo: "lasso-security/claude-hooks",
    name: "Lasso Claude Hooks",
    category: "Safety & Security",
    fallbackDescription:
      "Security integrations for Claude Code, including prompt injection defenses.",
  },
  {
    repo: "dwarvesf/claude-guardrails",
    name: "Claude Guardrails",
    category: "Safety & Security",
    fallbackDescription:
      "Hardened security configuration with permission deny rules, shell hooks and prompt injection defense.",
  },
  {
    repo: "wangbooth/Claude-Code-Guardrails",
    name: "Claude Code Guardrails",
    category: "Safety & Security",
    fallbackDescription:
      "Prevents accidental code loss with branch protection, automatic checkpoints and safe commit squashing.",
  },
  {
    repo: "nizos/tdd-guard",
    name: "TDD Guard",
    category: "Code Quality",
    fallbackDescription: "Automated test-driven development enforcement.",
  },
  {
    repo: "parcadei/Continuous-Claude-v3",
    name: "Continuous Claude",
    category: "Context & Memory",
    fallbackDescription:
      "Context management that keeps state between sessions with ledgers and handoffs.",
  },
  {
    repo: "shanraisshan/claude-code-hooks",
    name: "Voice Hooks",
    category: "Notifications",
    fallbackDescription: "Adds a voice announcement to each hook event.",
  },
  {
    repo: "trentmcnitt/cc-notifier",
    name: "CC Notifier",
    category: "Notifications",
    fallbackDescription: "Desktop and push notifications on macOS.",
  },
  {
    repo: "tzachbon/claude-model-router-hook",
    name: "Model Router",
    category: "Workflow",
    fallbackDescription:
      "Switches model tier automatically based on task complexity.",
  },
  {
    repo: "ramakay/claude-organizer",
    name: "Claude Organizer",
    category: "Workflow",
    fallbackDescription:
      "Sorts temporary scripts from permanent docs while preserving your workflow.",
  },
  {
    repo: "backthread/add-reasoning-to-prs",
    name: "Add Reasoning to PRs",
    category: "Workflow",
    fallbackDescription:
      "Writes decisions, trade-offs and limitations into pull request descriptions and commit messages.",
  },
  {
    repo: "BotchetDig/workout-gate",
    name: "Workout Gate",
    category: "Fun",
    fallbackDescription:
      "Blocks your prompt until you do your push-ups, counted by webcam.",
  },
  {
    repo: "rar-file/claude-rpc",
    name: "Claude RPC",
    category: "Fun",
    fallbackDescription:
      "Shows your live Claude Code session in Discord Rich Presence.",
  },
  {
    repo: "GowayLee/cchooks",
    name: "cchooks (Python)",
    category: "SDKs",
    fallbackDescription: "A Python SDK for writing Claude Code hooks.",
  },
  {
    repo: "sushichan044/cc-hooks-ts",
    name: "cc-hooks-ts (TypeScript)",
    category: "SDKs",
    fallbackDescription: "Define Claude Code hooks with full type safety.",
  },
  {
    repo: "karanb192/claude-code-hooks",
    name: "Claude Code Hooks Marketplace",
    category: "Collections",
    fallbackDescription:
      "Installable plugin marketplace of safety, cost, observability and productivity hooks.",
  },
];
