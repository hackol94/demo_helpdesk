import { createServer } from "node:http";
import fs from "node:fs";
const systemPrompt = fs.readFileSync("prompts/system.md", "utf8");
const server = createServer(async (req, res) => {
  if (req.url === "/invoke" && req.method === "POST") {
    const chunks: Buffer[] = [];
    for await (const c of req) chunks.push(c as Buffer);
    const body = JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}") as { prompt?: string };
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ reply: `[Harness ${systemPrompt.length}c] ${body.prompt ?? ""}` }));
    return;
  }
  res.writeHead(404); res.end();
});
server.listen(Number(process.env.PORT ?? 7900), "127.0.0.1");