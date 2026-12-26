# Cuycard

## Development

Use Node.js 22 or newer, then run `npm install` and `npm run dev`. The game runs without account configuration, but the stamp book requires the services below.

## Stamp book setup

1. Connect the Cuycard project to its Neon database and enable Neon Auth. Run [db/schema.sql](db/schema.sql) in the SQL editor for the correct database and branch. Repeat for isolated preview databases.
2. Set `NEON_AUTH_COOKIE_SECRET` to a unique random secret of at least 32 characters in Vercel for each environment. Generate one with `openssl rand -base64 32` and enter it directly in Vercel; do not commit it. The Neon integration supplies `DATABASE_URL` and `NEON_AUTH_BASE_URL`.
3. Configure the production site's origin in Neon Auth trusted domains, enable email verification, and configure the Google OAuth client. For production, follow [Neon's auth checklist](https://neon.com/docs/auth/production-checklist).
4. Connect the Resend resource to Cuycard so `RESEND_API_KEY` is available. Set `RESEND_FROM_EMAIL` to a sender on the verified domain, such as `Cuycard <updates@example.com>`. Configure Neon Auth's SMTP provider separately for sign-in and password-reset emails.
5. Add the required variables to a private `.env.local` for local testing, or test in a configured Vercel preview. Never commit credentials.

Players can opt in to discovery and collection-completion emails. Failed notification attempts remain pending and can be retried from the book. Sign-in emails are handled by Neon Auth, not the stamp-book notification setting.

Each friend belongs to one of three stamp-book collections: recorded sounds, movements, or foods. Existing discoveries remain saved when collections change. Collection-completion notifications are sent at most once per collection.
