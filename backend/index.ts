import Fastify, { FastifyInstance } from "fastify";
import cors from "@fastify/cors";

import { ResearchBot } from "./agents/ResearchBot";
import { EngBot } from "./agents/EngBot";
import { EmailBot } from "./agents/EmailBot";

const server: FastifyInstance = Fastify();
server.register(cors, {});

server.post("/chat", async (req: any, res: any) => {
  const { sender, text } = req.body;

  console.log(`📩 Incoming message from ${sender}: ${text}`);

  let response: string | null = null;

  if (/researchbot/i.test(text)) {
    response = ResearchBot(text);
  } else if (/engbot/i.test(text)) {
    response = EngBot(text);
  } else if (/emailbot/i.test(text)) {
    response = EmailBot(text);
  }

  const reply = response || "No bot triggered.";
  console.log(`🤖 Responding: ${reply}`);

  return { sender: "system", text: reply };
});

server.listen(
  { port: 3001, host: "0.0.0.0" },
  (err: Error | null, address: string) => {
    if (err) throw err;
    console.log(`🚀 Backend running at ${address}`);
  }
);
