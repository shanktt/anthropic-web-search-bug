import express from "express";
import { pipeUIMessageStreamToResponse, ToolLoopAgent } from "ai";
import { anthropic } from "@ai-sdk/anthropic";

const app = express();
app.use(express.json());

const webSearchTool = anthropic.tools.webSearch_20250305({
  maxUses: 5,
});

app.post("/chat", async (req, res) => {
  const { message } = req.body;

  if (!message) {
    res.status(400).json({ error: "Message is required" });
    return;
  }

  const agent = new ToolLoopAgent({
    model: anthropic("claude-sonnet-4-5"),
    instructions: "You are a helpful assistant.",
    tools: {
      webSearch: webSearchTool,
    },
  });

  const response = await agent.stream({messages: [{role: "user", content: message}]});
  const stream = response.toUIMessageStream();

  pipeUIMessageStreamToResponse({response: res, stream})
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
