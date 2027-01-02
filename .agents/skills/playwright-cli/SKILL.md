---
name: playwright-cli
description: Automate browser interactions, test web pages and work with Playwright tests.
allowed-tools: Bash(docker compose exec playwright-cli playwright-cli:*) Bash(docker compose exec playwright-cli node:*) Bash(docker compose exec e2e npx playwright:*)
---

# Browser automation with Playwright CLI

The `playwright-cli` Docker service is defined in
`docker-compose.override.yml` under the `playwright-cli` profile. Start the
base services and that profile before using it:

```bash
docker compose up -d
docker compose --profile=playwright-cli up -d
```

Run CLI commands through the persistent service. Its host network makes the
application available at the same URLs as on the host, such as
`http://localhost:3000`:

```bash
docker compose exec playwright-cli playwright-cli open http://localhost:3000
docker compose exec playwright-cli playwright-cli snapshot
docker compose exec playwright-cli playwright-cli close
```

The service mounts the repository at `/workspace`. Snapshots and screenshots
written by the CLI are saved under the repository's `.playwright-cli/` path;
that path is ignored by Git and excluded from Prettier. Use explicit filenames
there when an artifact must be found again:

```bash
docker compose exec playwright-cli playwright-cli snapshot --filename=.playwright-cli/before.yml
docker compose exec playwright-cli playwright-cli screenshot --filename=.playwright-cli/before.png
```

## Interaction workflow

Start with a fresh named session, take a snapshot, and use its refs for actions.
Take another snapshot after navigation or a state-changing action because refs
can change:

```bash
docker compose exec playwright-cli playwright-cli -s=task open http://localhost:3000
docker compose exec playwright-cli playwright-cli -s=task snapshot
docker compose exec playwright-cli playwright-cli -s=task click e15
docker compose exec playwright-cli playwright-cli -s=task snapshot
docker compose exec playwright-cli playwright-cli -s=task close
```

Supported interaction commands include `goto`, `click`, `dblclick`, `fill`,
`type`, `press`, `hover`, `select`, `check`, `uncheck`, `upload`, `drag`,
`drop`, `dialog-accept`, `dialog-dismiss`, `eval`, `find`, `resize`, and
`snapshot`. Prefer accessible locators or refs from the latest snapshot over
CSS selectors. Use `--raw` when output is intended for another command.

For visual snapshot work, use the repository's existing test setup rather than
opening an unrelated URL directly. Snapshot first, make the smallest necessary
interaction, then snapshot again and compare the resulting state. Do not use a
stale ref from a previous snapshot.

## Tests and application setup

Run the repository's Playwright tests in the `e2e` service, not in the CLI
container. Use the package scripts and keep reports from opening interactively:

```bash
docker compose --profile=e2e up -d
docker compose exec e2e env PLAYWRIGHT_HTML_OPEN=never npx playwright test
```

For test-generation or debug flows, follow the existing e2e setup and use the
CLI service only for browser interaction. Do not replace project fixtures,
authentication, or seed data with a direct `open` command. See the focused
guides in `references/` for test generation, storage, mocking, tracing, and
session cleanup.

## Clean sessions and artifacts

Use a semantic session name for parallel work. Close it when finished; use
`close-all` or `kill-all` only to clean up sessions owned by the current task.
Delete persistent data only when it is explicitly disposable:

```bash
docker compose exec playwright-cli playwright-cli -s=task close
docker compose exec playwright-cli playwright-cli list
docker compose exec playwright-cli playwright-cli close-all
```

Do not save credentials, tokens, or authenticated state in tracked files.
Prefer the default in-memory profile. If a persistent profile or storage-state
file is required, keep it below `.playwright-cli/` and remove it after use.

## References

- [Running Playwright tests](references/playwright-tests.md)
- [Request mocking](references/request-mocking.md)
- [Running Playwright code](references/running-code.md)
- [Browser session management](references/session-management.md)
- [Storage state](references/storage-state.md)
- [Test generation](references/test-generation.md)
- [Tracing](references/tracing.md)
- [Video recording](references/video-recording.md)
- [Inspecting element attributes](references/element-attributes.md)

## Source and maintenance

This entry point is adapted from Microsoft's official Playwright CLI skill at
the pinned revision
[`1159814fb7c6c74f863ece0e7f43e352425f1ef8`](https://github.com/microsoft/playwright/tree/1159814fb7c6c74f863ece0e7f43e352425f1ef8/packages/playwright-core/src/tools/skills/playwright-cli).
Playwright is maintained by Microsoft and distributed under the Apache-2.0
license: [repository](https://github.com/microsoft/playwright),
[license](https://github.com/microsoft/playwright/blob/1159814fb7c6c74f863ece0e7f43e352425f1ef8/LICENSE),
and [releases](https://github.com/microsoft/playwright/releases).

The upstream examples were adapted here to the documented ecamp3 Docker
service, repository artifact paths, e2e test service, snapshot-first workflow,
and clean-session requirement. Commands that depend on a user's local global
installation or on unsupported browser attachment workflows are intentionally
not presented as ecamp3 commands.
