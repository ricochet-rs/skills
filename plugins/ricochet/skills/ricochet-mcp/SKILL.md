---
name: ricochet-mcp
description: Use for questions about connecting Claude Code, Claude Desktop, claude.ai, ChatGPT, Cursor, or another AI assistant to Ricochet through MCP, such as running `ricochet mcp`, adding the server's `/api/v0/mcp` endpoint, signing in with OAuth or an API key, what the assistant can see and do, disconnecting an app, and errors like "This app is not registered with this server", "Invalid API key", or "serving local tools only".
---

# Connect an AI assistant to Ricochet

There are two ways to connect an assistant:

- **`ricochet mcp`**, the CLI's MCP server over stdio. It uses the server and API key that `ricochet login` saved, and adds tools that deploy local projects. Use it for assistants that run on your machine, such as Claude Code and Cursor.
- **The server's endpoint** at `https://<server>/api/v0/mcp`, built into Ricochet 0.25 and later. Use it for assistants that cannot run a local command, such as claude.ai and ChatGPT.

Either way, the assistant sees what you see: the items you own or collaborate on, with your role on each.
Admins can list every item on the server.

The server's endpoint offers these tools, which only read:

| Tool | What it does |
| --- | --- |
| `list_items` | Lists the items you can access, with each item's owner and your role on it |
| `get_ricochet_toml` | Gets an item's `_ricochet.toml`, without its environment variables, for items you can publish |
| `list_deployments` | Lists every deployment of an item |
| `get_deployment` | Gets one deployment and whether its packages are still installing |
| `list_deployment_logs` | Lists the IDs of a deployment's package install logs, one per architecture |
| `list_instances` | Lists an app's running instances, with each one's connections, start time, and peak memory |

Use `get_ricochet_toml` to fetch the server's settings before changing `_ricochet.toml`, as the `ricochet-cli` skill describes.

On Ricochet Cloud, the server address is the instance address, such as `https://prod-acme-corp.cloud.ricochet.rs`.

## `ricochet mcp`

The pi package starts `ricochet mcp` for you.
In Claude Code and Codex, add it yourself, as the next sections show.
It needs CLI 1.5.0 or later, so update an older CLI as the `ricochet-cli` skill describes.
Sign in once with the CLI first, as the `ricochet-cli` skill describes:

```sh
ricochet login
```

### Add it to Claude Code

When the user wants Claude Code to see their Ricochet items and no `ricochet` MCP server is connected, ask, then add it for every project:

```sh
claude mcp add --scope user ricochet -- ricochet mcp
```

Tell the user to restart Claude Code, or run `/mcp`, so the tools appear.
Check that it connected with `claude mcp list`.

### Add it to Codex

When the user wants Codex to see their Ricochet items and `~/.codex/config.toml` has no `ricochet` MCP server, ask, then add this to that file:

```toml
[mcp_servers.ricochet]
command = "ricochet"
args = ["mcp"]
```

Tell the user to restart Codex so the tools appear.

### pi

In pi, the `ricochet-rs/skills` package registers the server for each session, so `pi mcp list` does not show it.
Run `/mcp` to see it.
A `ricochet` entry in `~/.pi/agent/mcp.json` or `.pi/mcp.json` takes its place.
To add it to pi without the package:

```sh
pi mcp add ricochet -- ricochet mcp
```

### What it offers

At startup, `ricochet mcp` connects to the default server's `/api/v0/mcp` with the saved API key and offers the server's tools.
To use another saved server, start it with `ricochet mcp --server <SERVER>`, or set `RICOCHET_SERVER`.

It also adds two tools that run on your machine.
Each takes the absolute path of a directory that has a `_ricochet.toml`:

| Tool | What it does |
| --- | --- |
| `preview_bundle` | Lists the files a deploy would send, like `ricochet deploy --dry-run` |
| `deploy` | Deploys the directory, like `ricochet deploy` |

When it finds no saved server or API key, or the server does not answer, it logs `could not reach the server's MCP endpoint, serving local tools only` with the reason, and offers only these two tools.
Run `ricochet login`, check that the server runs Ricochet 0.25 or later, and restart the assistant.

## The server's endpoint

### Claude Code

```sh
claude mcp add --transport http ricochet https://ricochet.example.com/api/v0/mcp
```

Then run `/mcp`, select **ricochet**, and select **Authenticate**.

### Other assistants

Use `https://<server>/api/v0/mcp` and sign in with OAuth:

- **claude.ai and Claude Desktop**: add a custom connector with the address and keep the default sign-in.
- **ChatGPT**: add a connector with the address and choose OAuth.
- **Cursor**: add the server to `mcp.json`:

  ```json
  {
    "mcpServers": {
      "ricochet": { "url": "https://ricochet.example.com/api/v0/mcp" }
    }
  }
  ```

### Sign in

When the assistant asks, sign in to Ricochet in the browser.
Check the app name and the return address, then select **Allow**.
The assistant stays signed in as long as it uses Ricochet at least once every 30 days.

### Use an API key instead

Use a key for scripts and for clients that cannot sign in through a browser.

1. Open **Credentials** in the sidebar and select **Create API Key**.
2. Keep **List and read items** ticked under **API Key permissions**. Ricochet refuses a key without it.
3. Send the key in the `Authorization` header as `Key <api_key>`:

```sh
claude mcp add --transport http ricochet https://ricochet.example.com/api/v0/mcp \
  --header "Authorization: Key rico_..."
```

The assistant can do only what the key allows.
Never write the key into a file that is committed.

### Disconnect an app

Open **Profile** from the user menu, find the app under **Connected apps**, and select **Disconnect**.
The app is signed out at once and must ask again before it can use Ricochet.

## Errors

| Error | Fix |
| --- | --- |
| The `ricochet` MCP server fails to start | Install the CLI, or update it to 1.5.0 or later, as the `ricochet-cli` skill describes. |
| `serving local tools only` with `no API key configured` | Run `ricochet login`, then restart the assistant. |
| `serving local tools only` with any other reason | Check that the server runs Ricochet 0.25 or later and answers at its address, then restart the assistant. |
| `This app is not registered with this server` | Remove the connection in the assistant and add it again. |
| `Invalid API key` or `Expired API key` | Create a new key, or run `ricochet login` again. |
| `This account is locked` | Ask an admin to restore access. |
| The key is refused | Create the key with **List and read items** ticked. |

To change settings, run tasks, or manage environment variables, use the `ricochet-cli` skill.
