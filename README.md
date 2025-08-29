This is a simple full-stack prototype where AI teammates (ResearchBot, EngBot, EmailBot) can join a Slack-like workspace and collaborate with humans.

What it does

ResearchBot: summarizes docs

EngBot: gives quick API examples

EmailBot: drafts email replies

The bots respond in the channel context, not just in DMs.

Tech stack

Backend: Node.js, Fastify, TypeScript

Frontend: React, TypeScript, Axios

Run locally

Backend:

cd backend
npm install
npm run dev


Frontend:

cd frontend
npm install
npm start


Then open http://localhost:3000 and try chatting with the bots.

Future work

Right now the integrations are mocked, but this could be expanded to real Slack apps, Google Docs summarization, Gmail drafting, etc.
