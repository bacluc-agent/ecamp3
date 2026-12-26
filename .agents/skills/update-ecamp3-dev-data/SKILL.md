---
name: update-ecamp3-dev-data
description: Update ecamp3 dev seed data via a migration dump.
---

# Update ecamp3 dev seed data

Use when a change must be picked up automatically by dev/PR deployments and developers.
The change must be captured as a dev-data migration (not only local DB state).

Source: [api/migrations/dev-data/README.md](https://github.com/ecamp/ecamp3/blob/devel/api/migrations/dev-data/README.md)

1. Start the dev environment (repo root):

   ```bash
   docker compose up -d
   ```

2. Reset local DB so only seed data remains (deletes local DB data):

   ```bash
   docker compose stop api
   docker compose stop database
   docker compose rm -f database
   docker volume rm $(basename $(pwd))_db-data-postgres
   docker compose up -d
   ```

3. Make the desired changes via the frontend.

4. Dump the migration:

   ```bash
   (cd api/migrations/dev-data && ./create-data-migration-dump.sh)
   ```

5. Optional: adjust `api/migrations/dev-data/data.sql` manually.

6. Stage and commit `api/migrations/dev-data/`.
