# anthropic-web-search-bug

Express server with AI SDK agent that has web search capabilities.

## Setup

Install dependencies:

```bash
bun install
```

Create a `.env` file with your Anthropic API key:

```
ANTHROPIC_API_KEY=your-key-here
```

## Run

```bash
bun run index.ts
```

## Test

```bash
curl -N -X POST http://localhost:3000/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "What is the latest news about AI?"}'
```
