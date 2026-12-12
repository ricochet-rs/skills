---
name: ricochet-mcp
description: Use for questions about connecting Claude Code, Claude Desktop, claude.ai, ChatGPT, Cursor, or another AI assistant to Ricochet through MCP, such as adding the server's `/api/v0/mcp` endpoint, signing in with OAuth or an API key, what the assistant can see and do, disconnecting an app, and errors like "This app is not registered with this server" or "Invalid API key".
---

# Connect an AI assistant to Ricochet

Ricochet 0.25 and later has an MCP endpoint at `https://<server>/api/v0/mcp`.
Ask the user for their server's whole address, because every server has its own.

The assistant sees what you see: the items you own or collaborate on, with your role on each.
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
| `This app is not registered with this server` | Remove the connection in the assistant and add it again. |
| `Invalid API key` or `Expired API key` | Create a new key, or run `ricochet login` again. |
| `This account is locked` | Ask an admin to restore access. |
| The key is refused | Create the key with **List and read items** ticked. |

To change settings, run tasks, or manage environment variables, use the `ricochet-cli` skill.
