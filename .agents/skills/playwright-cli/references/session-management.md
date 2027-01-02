# Browser session management

The ecamp3 CLI daemon runs in the persistent `playwright-cli` Docker service
from the `playwright-cli` Compose profile. Prefix commands with `docker compose
exec playwright-cli` and use a named session when work may run in parallel:

```bash
docker compose exec playwright-cli playwright-cli -s=auth open http://localhost:3000
docker compose exec playwright-cli playwright-cli -s=public open https://example.com
docker compose exec playwright-cli playwright-cli -s=auth snapshot
docker compose exec playwright-cli playwright-cli -s=public snapshot
```

Sessions have separate cookies, local storage, session storage, IndexedDB,
cache, history, and tabs. Never reuse an authenticated session for unrelated
work. Prefer the default in-memory profile; do not persist credentials in the
repository.

## Cleanup

Close each session when the workflow ends:

```bash
docker compose exec playwright-cli playwright-cli -s=auth close
docker compose exec playwright-cli playwright-cli -s=public close
docker compose exec playwright-cli playwright-cli list
```

If a session is left by a failed run, `close-all` stops all CLI sessions and
`kill-all` forcefully terminates stale browser processes. Use either only when
the sessions belong to the current task. `delete-data` removes persistent
browser data and should be used only when that data is disposable.

```bash
docker compose exec playwright-cli playwright-cli close-all
docker compose exec playwright-cli playwright-cli kill-all
docker compose exec playwright-cli playwright-cli -s=task delete-data
```

Snapshots, screenshots, traces, videos, PDFs, and temporary storage files
belong under `.playwright-cli/`, which is ignored by Git and excluded from
Prettier. Remove sensitive artifacts after use.
