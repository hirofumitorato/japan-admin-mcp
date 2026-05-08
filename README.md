# japan-admin-mcp

## Overview

Japanese government administration and subsidy search MCP for AI agents.

This MCP is built with [@mcp-factory/runtime](../../packages/runtime) and runs on **Cloudflare Workers**.
It enforces a plan-based access control layer so each tool can be gated by pricing tier.

---

## Available Tools

| Tool | Description | Plan |
|------|-------------|------|
| `search_subsidies` | Search for available government subsidies and grants for businesses and individuals. | Free |
| `search_programs` | Search for government programs and public support systems. | Free |
| `recommend_subsidies` | AI-powered recommendation of the most relevant subsidies based on business profile. | Pro |
| `analyze_eligibility` | Analyze application requirements and eligibility criteria for a given subsidy. | Pro |
| `notify_deadlines` | Retrieve upcoming application deadlines for subsidies and government programs. | Pro |
| `check_compatibility` | AI-powered compatibility check between a company profile and available subsidies. | Pro |

---

## Plans

### Free Plan

- `search_subsidies`
- `search_programs`

### Pro Plan

- `recommend_subsidies`
- `analyze_eligibility`
- `notify_deadlines`
- `check_compatibility`

### Enterprise Plan

- *(no tools)*

---

## Setup

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/) v3+

### Install dependencies

```bash
npm install
```

### Environment variables

- `E_GOV_API_KEY` (optional) — e-Gov API key for accessing government open data.
- `METI_API_KEY` (optional) — METI (Ministry of Economy) API key for subsidy data.

Set secrets with Wrangler:

```bash

```

---

## Development

Start a local Cloudflare Worker dev server:

```bash
npm run dev
```

The MCP server will be available at `http://localhost:8787`.

---

## Deploy

Deploy the worker to Cloudflare:

```bash
npm run deploy
```

---

## Usage with Claude / Smithery

### Claude Desktop

Add the following entry to your `claude_desktop_config.json`:

```json
{
  "mcpServers": {
    "japan-admin-mcp": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/inspector", "https://<YOUR_WORKER_URL>"]
    }
  }
}
```

Replace `<YOUR_WORKER_URL>` with the URL shown after `npm run deploy`.

### Smithery

This package ships a `smithery.yaml` that describes the MCP for the Smithery registry.
Once deployed, publish with:

```bash
npx @smithery/cli publish
```
