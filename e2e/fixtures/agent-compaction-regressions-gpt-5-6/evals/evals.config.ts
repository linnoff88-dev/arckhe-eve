import { defineEvalConfig } from "arckhe-eve/evals";

export default defineEvalConfig({
  maxConcurrency: 1,
  timeoutMs: 180_000,
});
