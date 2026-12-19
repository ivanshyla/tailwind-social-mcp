# Tailwind Social MCP

Model Context Protocol (MCP) server for **[Tailwind Social](https://social.tailwind.reviews)** — multi-account social media publishing across **20 channels** with built-in AI drafting, scheduling, and workspace approval workflows.

## Pricing Snapshot (2026)

| Plan | Monthly | Accounts | Cost / Account | Deliveries / mo | MCP & API |
| --- | --- | --- | --- | --- | --- |
| **Free** | **€0 / $0** | 3 direct channels | €0.00 | 30 | Included |
| **Starter** | **€7.50** | 10 accounts | €0.75 | 300 | Included |
| **Creator** | **€15** | 20 accounts | €0.75 | 750 | Included |
| **Growth** | **€25** | 30 accounts | €0.83 | 1,500 | Included |
| **Agency** | **€49** | 150 accounts | €0.33 | 5,000 | Included |
| **Scale** | **€119** | 500 accounts | €0.24 | 15,000 | Included |

*Free tier covers direct zero-cost channels (Telegram, Discord, Slack, Mastodon, WordPress, Dev.to, Hashnode, Ghost). Managed OAuth channels (Instagram, TikTok, Facebook, Threads, YouTube, LinkedIn, Pinterest, Bluesky) start on Starter (€7.50/mo).*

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
- **AI Content Studio (credits):** `generate_post_pack`, `generate_ugc_script_and_hooks`, `translate_post_pack`, `generate_carousel_slides`
- **Regional sister service (Poland/CEE):** For Polish BLIK billing, 49 local blog portals at 20–30 zł net, and ground micro-tasks, see [CleanWhale SMM+](https://smm.cleanwhale.pl).

## License

MIT
