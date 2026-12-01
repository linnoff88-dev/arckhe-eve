import { defineEvalConfig } from "arckhe-eve/evals";

export default defineEvalConfig({
  maxConcurrency: 1,
  timeoutMs: 600_000,
});
