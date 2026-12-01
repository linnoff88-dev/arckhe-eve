import type { ScenarioAppDescriptor } from "#internal/testing/scenario-app.js";

export const EVE_ROUTE_PORTABILITY_DESCRIPTOR: ScenarioAppDescriptor = {
  files: {
    "agent/channels/eve.ts": `import { none } from "arckhe-eve/channels/auth";
import { eveChannel } from "arckhe-eve/channels/eve";

export default eveChannel({
  auth: none(),
});
`,
  },
  name: "eve-route-portability",
};
