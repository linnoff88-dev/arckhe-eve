---
title: "TypeScript API"
description: "The define* helpers, the runtime ctx, and where each one is imported from."
---

This is the public surface of the `eve` package: the `define*` helpers you author with, the `ctx` they receive at runtime, and the import path for each. The full contract lives in `packages/arckhe-eve/src/public/index.ts`; anything not exported there is a framework internal.

Identity comes from the filesystem, not a field you set. A tool at `agent/tools/get_weather.ts` is `get_weather`, and a connection at `agent/connections/linear.ts` is `linear`, so no definition carries a `name` or `id`.

Most files look the same: import a helper, default-export the result.

```ts title="agent/agent.ts"
import { defineAgent } from "eve";

export default defineAgent({ model: "anthropic/claude-opus-4.8" });
```

```ts title="agent/tools/get_weather.ts"
import { defineTool } from "arckhe-eve/tools";
import { z } from "zod";

export default defineTool({
  description: "Get the weather for a city.",
  inputSchema: z.object({ city: z.string() }),
  async execute({ city }, ctx) {
    return { city, condition: "Sunny" };
  },
});
```

## The define\* helpers

| Helper                                                | Import from                                   | Authored at                          | Guide                                                  |
| ----------------------------------------------------- | --------------------------------------------- | ------------------------------------ | ------------------------------------------------------ |
| `defineAgent`                                         | `eve`                                         | `agent/agent.ts`                     | [agent.ts](https://linnoff88-dev.github.io/arckhe-eve/)                            |
| `defineTool`                                          | `arckhe-eve/tools`                                   | `agent/tools/<name>.ts`              | [Tools](../tools)                                      |
| `defineDynamic`                                       | `arckhe-eve/tools`, `arckhe-eve/skills`, `arckhe-eve/instructions` | `agent/{tools,skills,instructions}/` | [Dynamic capabilities](https://linnoff88-dev.github.io/arckhe-eve/) |
| `defineMcpClientConnection`                           | `arckhe-eve/connections`                             | `agent/connections/<name>.ts`        | [MCP connections](https://linnoff88-dev.github.io/arckhe-eve/)                  |
| `defineOpenAPIConnection`                             | `arckhe-eve/connections`                             | `agent/connections/<name>.ts`        | [OpenAPI connections](https://linnoff88-dev.github.io/arckhe-eve/)          |
| `defineChannel`                                       | `arckhe-eve/channels`                                | `agent/channels/<name>.ts`           | [Custom channels](https://linnoff88-dev.github.io/arckhe-eve/)                  |
| `eveChannel`, `slackChannel`, and the other platforms | `arckhe-eve/channels/<platform>`                     | `agent/channels/<platform>.ts`       | [Channels](https://linnoff88-dev.github.io/arckhe-eve/)                       |
| `defineSkill`                                         | `arckhe-eve/skills`                                  | `agent/skills/<name>.ts`             | [Skills](https://linnoff88-dev.github.io/arckhe-eve/)                                    |
| `defineInstructions`                                  | `arckhe-eve/instructions`                            | `agent/instructions.ts`              | [Instructions](https://linnoff88-dev.github.io/arckhe-eve/)                        |
| `defineHook`                                          | `arckhe-eve/hooks`                                   | `agent/hooks/<slug>.ts`              | [Hooks](https://linnoff88-dev.github.io/arckhe-eve/)                               |
| `defineSchedule`                                      | `arckhe-eve/schedules`                               | `agent/schedules/<name>.ts`          | [Schedules](https://linnoff88-dev.github.io/arckhe-eve/)                              |
| `defineState`                                         | `arckhe-eve/context`                                 | tools, hooks, lifecycle              | [Session context](https://linnoff88-dev.github.io/arckhe-eve/)           |
| `defineSandbox`                                       | `arckhe-eve/sandbox`                                 | `agent/sandbox.ts`                   | [Sandbox](https://linnoff88-dev.github.io/arckhe-eve/)                                  |
| `defineInstrumentation`                               | `arckhe-eve/instrumentation`                         | `agent/instrumentation.ts`           | [instrumentation.ts](https://linnoff88-dev.github.io/arckhe-eve/)        |
| `defineRemoteAgent`                                   | `eve`                                         | `agent/subagents/<id>/agent.ts`      | [Remote agents](https://linnoff88-dev.github.io/arckhe-eve/)               |
| `defineEval`                                          | `arckhe-eve/evals`                                   | `evals/*.eval.ts`                    | [Evals](https://linnoff88-dev.github.io/arckhe-eve/)                             |
| `defineEvalConfig`                                    | `arckhe-eve/evals`                                   | `evals/evals.config.ts`              | [Evals](https://linnoff88-dev.github.io/arckhe-eve/)                             |
| `mockModel`                                           | `arckhe-eve/evals`                                   | Deterministic fixture agent models   | [Evals](https://linnoff88-dev.github.io/arckhe-eve/)                             |
| `useEveAgent`                                         | `arckhe-eve/react`, `arckhe-eve/vue`, `arckhe-eve/svelte`          | frontend                             | [Frontend](https://linnoff88-dev.github.io/arckhe-eve/)                |

A few non-`define*` helpers round out the set: `disableTool` and `experimental_workflow` from `arckhe-eve/tools` (see [Default harness](https://linnoff88-dev.github.io/arckhe-eve/)), the route verbs `GET`/`POST`/`PUT`/`PATCH`/`DELETE`/`WS` from `arckhe-eve/channels`, the approval policies `always`/`once`/`never` from `arckhe-eve/tools/approval`, and the channel auth helpers `localDev`/`vercelOidc`/`placeholderAuth` from `arckhe-eve/channels/auth`. To wrap a built-in tool, import its default value from `arckhe-eve/tools/defaults` (`bash`, `readFile`, `writeFile`, `glob`, `grep`, `webFetch`, `webSearch`, `todo`, `loadSkill`). `AgentReasoningDefinition` is exported from `eve` for the top-level `defineAgent({ reasoning })` setting. `AgentLimitsDefinition` is exported for `defineAgent({ limits })`. `AgentWorkflowDefinition` and `AgentWorkflowWorldDefinition` are exported from `eve` for the `defineAgent({ experimental: { workflow } })` config shape. `ExperimentalWorkflowToolInput` is exported from `arckhe-eve/tools` for the `experimental_workflow(...)` config shape.

## Runtime context (`ctx`)

`ctx` is passed to your tool `execute`, hook handlers, channel event handlers, and connection auth/header resolvers. It is live only while authored code is running, so reaching for it at module top level throws. See [Session context](https://linnoff88-dev.github.io/arckhe-eve/) for the full model.

| Member                      | Use                                                                          |
| --------------------------- | ---------------------------------------------------------------------------- |
| `ctx.session`               | Current session, turn, auth, and optional parent lineage (read-only)         |
| `ctx.getSandbox()`          | Live sandbox handle for the current agent                                    |
| `ctx.getSkill(identifier)`  | Handle for a named skill visible to the current agent                        |
| `ctx.getToken(provider)`    | Resolve a bearer token for an inline auth provider such as `connect("...")`  |
| `ctx.requireAuth(provider)` | Evict and re-authorize an inline provider, commonly after a downstream `401` |

## Imports at a glance

| Import                                                      | Holds                                                                 |
| ----------------------------------------------------------- | --------------------------------------------------------------------- |
| `eve`                                                       | `defineAgent`, `defineRemoteAgent`, agent config types                |
| `arckhe-eve/tools`                                                 | `defineTool`, `defineDynamic`, `disableTool`, `experimental_workflow` |
| `arckhe-eve/tools/defaults`                                        | the built-in tools as plain values                                    |
| `arckhe-eve/tools/approval`                                        | `always`, `once`, `never`                                             |
| `arckhe-eve/connections`                                           | `defineMcpClientConnection`, `defineOpenAPIConnection`                |
| `arckhe-eve/channels`                                              | `defineChannel`, route verbs                                          |
| `arckhe-eve/channels/eve`                                          | `eveChannel`                                                          |
| `arckhe-eve/channels/auth`                                         | `localDev`, `vercelOidc`, `placeholderAuth`                           |
| `arckhe-eve/channels/{slack,discord,teams,telegram,twilio,github}` | platform channel factories                                            |
| `arckhe-eve/hooks`                                                 | `defineHook`                                                          |
| `arckhe-eve/schedules`                                             | `defineSchedule`                                                      |
| `arckhe-eve/skills`                                                | `defineSkill`, `defineDynamic`                                        |
| `arckhe-eve/instructions`                                          | `defineInstructions`, `defineDynamic`                                 |
| `arckhe-eve/context`                                               | `defineState`, session and state types                                |
| `arckhe-eve/sandbox`                                               | `defineSandbox`, backends                                             |
| `arckhe-eve/instrumentation`                                       | `defineInstrumentation`, `isChannel`                                  |
| `arckhe-eve/models/openai`                                         | `experimental_chatgpt`                                                |
| `arckhe-eve/evals`                                                 | `defineEval`, `defineEvalConfig`, `mockModel`, eval types             |
| `arckhe-eve/evals/expect`                                          | `includes`, `equals`, `matches`, `similarity`                         |
| `arckhe-eve/evals/reporters`                                       | `Braintrust`, `JUnit`, `EvalReporter`                                 |
| `arckhe-eve/evals/loaders`                                         | `loadJson`, `loadYaml`                                                |
| `arckhe-eve/react`, `arckhe-eve/vue`, `arckhe-eve/svelte`                        | `useEveAgent`                                                         |
| `arckhe-eve/next`, `arckhe-eve/nuxt`, `arckhe-eve/sveltekit`                     | framework bundler plugins                                             |
| [`arckhe-eve/client`](https://linnoff88-dev.github.io/arckhe-eve/)                   | `Client`, `ClientSession`                                             |

Exported types ship from the same entrypoint as the helper they describe (for example `ToolDefinition` and `ToolContext` from `arckhe-eve/tools`). For the exhaustive list, read `packages/arckhe-eve/src/public/index.ts`.

## ChatGPT subscription models

`experimental_chatgpt()` from `arckhe-eve/models/openai` serves an OpenAI model through the local Codex login and bills the ChatGPT subscription. With no argument, it selects `gpt-5.6-sol`:

```ts title="agent/agent.ts"
import { defineAgent } from "eve";
import { experimental_chatgpt } from "arckhe-eve/models/openai";

export default defineAgent({
  model: experimental_chatgpt(),
  modelContextWindowTokens: 200_000,
});
```

Pass another bare OpenAI model slug to override the default. The helper reads credentials from `codex login`, so use it only where that local login exists.

## What to read next

- [`agent.ts`](https://linnoff88-dev.github.io/arckhe-eve/): the agent config these helpers configure
- [Tools](../tools): `defineTool`, the most-used helper
- [Project layout](https://linnoff88-dev.github.io/arckhe-eve/): where each define\* lives on disk
