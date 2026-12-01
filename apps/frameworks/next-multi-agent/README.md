# Next.js multi-agent eve demo

This app demonstrates `withEve({ agents })` with three independent eve agents
mounted into one Next.js app:

- `support` at `/arckhe-eve/agents/support/arckhe-eve/v1/*`
- `billing` at `/arckhe-eve/agents/billing/arckhe-eve/v1/*`
- `research` at `/arckhe-eve/agents/research/arckhe-eve/v1/*`

Run it locally with:

```sh
pnpm --filter framework-next-multi-agent dev
```

The page calls each agent with `useEveAgent({ agent: "<name>" })`.
