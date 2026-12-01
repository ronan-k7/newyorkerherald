# Newyorkerherald database setup

Use Node.js 24. The site stores member accounts, revocable sessions, comments, subscriptions, and contact messages in SQLite.

## Local development

Run `npm run db:setup` before starting the site. Local development stores the database under the ignored `.herald-data` directory. Setup can be repeated and imports existing entries from `src/data/db/comments.json` and `subscriptions.json` without duplicating them. If the running site has newer versions of those files, use copies of those versions when running the import.

## Production

For Vercel, configure `TURSO_DATABASE_URL` and `TURSO_AUTH_TOKEN` as server-side environment variables. Use a write-capable token. Run `npm run db:setup` from a trusted machine with those same variables set before deploying the application. The setup command also reads `.env.local`.

For a self-hosted Node server, set `HERALD_DB_PATH` to an absolute file path on a persistent writable volume, then run setup with the same path. Keep backups of the database. The production server requires an explicit database configuration.

## Newsroom operations

Contact submissions appear in the database table `newsroom_inbox`. Editors with database access can read them in their database console:

```sql
SELECT receivedAt, department, subject, name, email, message
FROM newsroom_inbox
ORDER BY receivedAt DESC;
```

Run `npm run db:setup -- reader@example.org "Reader Name"` to provision a member. The command generates a unique password and displays it once. Run it in a private terminal and share the credential securely. The old demo accounts are retired.

## Verification

Run `npm run build` and then `node scripts/test-site-fixes.mjs`. The regression checks use an isolated temporary database.
