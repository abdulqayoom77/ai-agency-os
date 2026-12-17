# AI Agency OS

> Portfolio project. **[Live demo](https://ai-agency-os-ochre.vercel.app)**: open it and click the demo button to explore a read-only workspace with sample data.

One workspace for a digital agency: clients, projects, tasks, notes, files and a knowledge base. AI is built into the workflows rather than added as a separate chatbot.

## What it does

- **Clients and projects:** track clients and their projects, and see every task, note and file for each project in one place.
- **Tasks:** a drag-and-drop board (To do, In progress, Review, Done) with priorities and due dates.
- **AI task breakdown:** turn a project description into milestones and tasks, then review and edit them before saving.
- **AI summaries and drafts:** summarise notes and project status, and draft client emails and updates from reusable prompt templates.
- **Workspace insights:** flags overdue tasks, stalled projects and inactive clients.
- **Files and knowledge base:** upload documents (stored on Cloudinary) and keep reusable snippets and guides that the AI can use as context.
- **Teams:** organisations with Owner, Admin, Member and Viewer roles, email verification and rate limiting.

## Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, shadcn/ui · PostgreSQL with Prisma · Auth.js · Vercel AI SDK with Groq · Cloudinary · Nodemailer · Vitest and Playwright

The AI layer has a provider interface and a router (`src/lib/ai/`), so models can be swapped without touching feature code. A context engine assembles the relevant client, project, task and note data into each prompt.

## Run it locally

```bash
npm install            # create a .env file with the variables below first
npx prisma migrate dev
npx tsx seed.ts        # optional sample data
npm run dev            # http://localhost:3000
```

Environment variables:

| Variable | Used for |
|----------|----------|
| `DATABASE_URL` | PostgreSQL connection |
| `GROQ_API_KEY` | AI features |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | File uploads |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM` | Verification and notification emails |
| `NEXT_PUBLIC_SITE_URL` | Links in emails |
| `DEMO_MODE` | Set to `off` to turn off the public demo |

## Tests

```bash
npm run test:run       # unit and component tests (Vitest)
npx playwright test    # end-to-end tests
```

## Project notes

Product docs, decisions and feature specs are in `docs/` and `context/`.
