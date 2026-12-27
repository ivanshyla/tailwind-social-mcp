# Tailwind Social MCP

Model Context Protocol (MCP) server for **[Tailwind Social](https://social.tailwind.reviews)** — multi-account social media publishing across **20 channels**, unified inbox (Instagram DMs, Facebook Messenger, X DMs), Meta Comment-to-DM, and AI content workflows.

> **Note:** Tailwind Social (`social.tailwind.reviews`) is an independent social media scheduler and MCP server for AI agents. It is not affiliated with Tailwind App (Pinterest scheduler) or Tailwind CSS.

## Pricing Snapshot (2026)

| Plan | Monthly | Accounts | Cost / Account | Deliveries / mo | Outbound DM threads / mo | MCP & API |
| --- | --- | --- | --- | --- | --- | --- |
| **Free** | **€0 / $0** | 3 channels (incl. IG/FB/Threads/LinkedIn, excl. X) | €0.00 | 15 | 0 (read-only inbox) | Included |
| **Starter** | **€7.50** | 10 accounts | €0.75 | 300 | 100 | Included |
| **Creator** | **€15** | 20 accounts | €0.75 | 750 | 300 | Included |
| **Growth** | **€25** | 30 accounts | €0.83 | 1,500 | 750 | Included |
| **Agency** | **€49** | 150 accounts | €0.33 | 5,000 | 2,000 | Included |
| **Scale** | **€119** | 500 accounts | €0.24 | 15,000 | 5,000 | Included |

*Free tier covers any 3 channels including Instagram, Facebook, Threads, LinkedIn, YouTube, Pinterest, Bluesky, Telegram, Discord, Slack, Mastodon, WordPress, Dev.to, Hashnode, and Ghost (15 deliveries/month, 10 AI credits). Only X (Twitter) requires Starter (€7.50/mo) or higher due to per-request X API fees.*

See full machine-readable pricing at [https://social.tailwind.reviews/pricing.md](https://social.tailwind.reviews/pricing.md).

## Quick Start (Claude Desktop / Cursor / Claude Code / Codex)

Get a workspace key in **Agents & API** at [https://social.tailwind.reviews/register](https://social.tailwind.reviews/register) (public catalog tools also work without a key).

### Option A — Streamable HTTP JSON-RPC 2.0

Endpoint: `https://social.tailwind.reviews/api/mcp`  
Header: `Authorization: Bearer <TAILWIND_SOCIAL_API_KEY>`

### Option B — Stdio Bridge (Node.js 20+, zero runtime dependencies)

```json
{
  "mcpServers": {
    "tailwind-social": {
      "command": "npx",
      "args": ["--yes", "github:ivanshyla/tailwind-social-mcp"],
      "env": {
        "TAILWIND_SOCIAL_API_KEY": "YOUR_WORKSPACE_KEY"
      }
    }
  }
}
```

## Available Tools

- **Public discovery:** `list_plans_and_credits`, `list_blog_pr_sites`, `search_ugc_creators`, `estimate_ugc_campaign`
- **Workspace & publishing:** `get_workspace_status`, `list_social_accounts`, `create_connect_link`, `create_or_schedule_post`, `list_posts`, `delete_post`
- **Unified Inbox & Comment-to-DM:** `get_inbox_stats`, `sync_inbox`, `list_inbox_conversations`, `get_conversation_messages`, `reply_dm`, `mark_conversation_read`, `list_comments`, `reply_comment`, `comment_to_dm` *(IG/FB/X DMs + Meta Private Replies; 24-hour Meta reply window applies; LinkedIn, Threads, and TikTok EEA DMs are not supported via official APIs)*
- **AI Content Studio (credits):** `generate_post_pack`, `generate_ugc_script_and_hooks`, `translate_post_pack`, `generate_carousel_slides`
- **Regional sister service (Poland/CEE):** For Polish BLIK billing, 49 local blog portals at 20–30 zł net, and ground micro-tasks, see [CleanWhale SMM+](https://smm.cleanwhale.pl).

## Ready-to-Import n8n Templates

Import directly into n8n (`Workflows → Import from File`):

- [`templates/n8n/rss-to-6-channels.json`](templates/n8n/rss-to-6-channels.json) — Poll an RSS feed every 2 hours and queue drafts across multiple social accounts.
- [`templates/n8n/instagram-comment-to-dm.json`](templates/n8n/instagram-comment-to-dm.json) — Listen for `inbox.comment_received` webhooks and send a Meta Private Reply (Comment-to-DM) when a keyword matches.
- [`templates/n8n/telegram-to-drafts.json`](templates/n8n/telegram-to-drafts.json) — Turn Telegram messages into pending multi-channel drafts in Tailwind Social.

Interactive 2026 cost comparison calculator: [https://social.tailwind.reviews/calculator](https://social.tailwind.reviews/calculator)

## Try it online on Glama

Browse the server's tools, inspect its quality score, and test it online using the [MCP Inspector on Glama](https://glama.ai/mcp/servers/ivanshyla/tailwind-social-mcp):

[![Tailwind Social MCP server](https://glama.ai/mcp/servers/ivanshyla/tailwind-social-mcp/badges/score.svg)](https://glama.ai/mcp/servers/ivanshyla/tailwind-social-mcp)

## License

MIT
