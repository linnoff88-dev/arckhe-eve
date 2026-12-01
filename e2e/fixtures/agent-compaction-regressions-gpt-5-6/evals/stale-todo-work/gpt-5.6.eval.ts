import { defineEval } from "arckhe-eve/evals";
import { testStaleTodoWork } from "@arckhe-eve/e2e-compaction-regression-shared/evals";

export default defineEval({
  description: "GPT-5.6 does not repeat completed work because a todo stayed pending.",
  async test(t) {
    await testStaleTodoWork(t, "gpt-5.6");
  },
});
