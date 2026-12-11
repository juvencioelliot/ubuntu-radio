# Ubuntu Radio

*La voix des Afro-descendants du Nouveau-Brunswick* · Éduquer – Informer – Divertir

Website for Ubuntu Radio, a bilingual (FR/EN) community web radio.

- **Plan:** [PLAN.md](PLAN.md)
- **Agent guide** (Claude Code and Codex): [AGENTS.md](AGENTS.md)
- **Current tasks:** [TASKS.md](TASKS.md)

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Host login

Set the server-side environment variable `HOST_PASSWORD` to a strong, randomly generated shared password in local development and in each Vercel environment that needs host access. The host signs in at `/fr/participer/animateur` or `/en/participer/animateur`. Sessions last eight hours and work in both languages. Changing the configured password invalidates existing sessions. An unset or empty password keeps the host view locked.
