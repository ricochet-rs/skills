<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
    <img src="assets/logo-light.svg" width="128" height="128" alt="The ricochet skills logo, a bunny in front of a gear">
  </picture>
</p>

<h1 align="center">ricochet agent skills</h1>

<p align="center">
  Deploy and run your R, Julia, and Python work on ricochet from Claude Code, Codex, and pi.
</p>

<p align="center">
  <a href="https://docs.ricochet.rs">Docs</a>
  ·
  <a href="https://ricochet.rs">Website</a>
  ·
  <a href="#install">Install</a>
  ·
  <a href="#skills">Skills</a>
</p>

---

Use natural langauge to connect to a `ricochet` server, deploy an application, trigger a script via REST API, and more.

## Install

Use `npx skills add ricochet-rs/skills` for simple installation.

### Claude Code:

```bash
/plugin marketplace add ricochet-rs/skills
/plugin install ricochet@ricochet-rs
/plugin install ricochet-admin@ricochet-rs
```

### Codex:

```bash
codex plugin marketplace add ricochet-rs/skills
```

Then install **ricochet** or **ricochet Admin** from the Codex plugins directory.

### Pi

In pi, install the repository as one package:

```bash
pi install git:github.com/ricochet-rs/skills@main
```

## Plugins

| Plugin           | Persona                        | Skills                                                                                              |
| ---------------- | ------------------------------ | --------------------------------------------------------------------------------------------------- |
| `ricochet`       | Data scientists and developers | Deploying apps, reports, notebooks, and scripts, then running, scheduling, scaling, and fixing them |
| `ricochet-admin` | Server administrators          | Installing, configuring, securing, and monitoring a self-hosted Ricochet server                     |

Use `ricochet` if you are a user of a ricochet server and `ricochet-admin` if you want to install or maintain a ricochet server.

## MCP server

Ricochet 0.25 and later has an MCP server at `https://<your-server>/api/v0/mcp`.
Type your server's whole address when you add it. In Claude Code:

```bash
claude mcp add --transport http ricochet https://ricochet.example.com/api/v0/mcp
```

Then run `/mcp`, select **ricochet**, and select **Authenticate**.

To connect another assistant, see [AI Assistants](https://docs.ricochet.rs/latest/user/managing-content/5-ai-assistants/) or ask the `ricochet-mcp` skill.

If the `ricochet` CLI isn't installed, the `ricochet-cli` skill can install it for you on Linux and Windows, after asking first.
It downloads a pinned release from [`ricochet-rs/cli`](https://github.com/ricochet-rs/cli/releases) and checks its SHA-256.
On macOS, follow the [CLI install instructions](https://docs.ricochet.rs/latest/user/deployment/1-ricochet-cli/).

## Need a place to deploy?

You will need a ricochet server to deploy to.

- **Public demo server**: [try.ricochet.rs](https://try.ricochet.rs)
- Create a cloud instance (30 day free trial) on [cloud.ricochet.rs](https://cloud.ricochet.rs)
- Self-host the free [Community Edition](https://docs.ricochet.rs/latest/admin/pricing/5-community-edition/) see the install docs: [docs.ricochet.rs](https://docs.ricochet.rs).
- Or purchase a license from [ricochet.rs/pricing](https://ricochet.rs/pricing).

## Examples

**Deploy and run**

- "Deploy this Shiny app to Ricochet."
- "Schedule this Python script to run every weekday at 9 AM."
- "Run my Jupyter notebook whenever we push to GitHub."
- "Why did my last deployment fail?"
- "Connect Claude Desktop to our Ricochet server."

**Build for ricochet**

- "Show the signed-in user's name in this app."
- "Keep my DuckDB database across deployments."
- "My app is slow to load the first time."
- "Give this task 8 GB of memory."

**Run a server**

- "Install Ricochet on this Ubuntu server behind Nginx."
- "Connect Ricochet to Microsoft Entra ID."
- "Move Ricochet from SQLite to Postgres."
- "Scrape Ricochet with Prometheus."

## Skills

### `ricochet`

| Skill                      | Use it to                                                                      |
| -------------------------- | ------------------------------------------------------------------------------ |
| `ricochet-cli`             | Install the CLI, sign in, write `_ricochet.toml`, deploy, and manage content   |
| `ricochet-apps`            | Choose the content type and make an app, report, or script work once deployed  |
| `ricochet-user-auth`       | Identify the signed-in user and restrict access by group or role               |
| `ricochet-scheduling`      | Run scripts, reports, and notebooks on a schedule                              |
| `ricochet-automation`      | Run tasks from CI or other tasks                                               |
| `ricochet-rest-api`        | Call Ricochet from code with an API key                                        |
| `ricochet-scaling`         | Set instance counts and connection limits for apps                             |
| `ricochet-resources`       | Set CPU and memory for apps and tasks                                          |
| `ricochet-package-repos`   | Choose where R and Python packages install from                                |
| `ricochet-troubleshooting` | Find out why a deployment, app, or task failed                                 |
| `ricochet-mcp`             | Connect Claude, ChatGPT, Cursor, or another assistant to Ricochet's MCP server |

### `ricochet-admin`

| Skill                             | Use it to                                                                                   |
| --------------------------------- | ------------------------------------------------------------------------------------------- |
| `ricochet-install`                | Install and upgrade on Linux, macOS, Windows, Docker, or Kubernetes, behind a reverse proxy |
| `ricochet-sign-in`                | Set up OIDC or SAML sign-in, groups, roles, and users                                       |
| `ricochet-server-config`          | Configure `ricochet-config.toml`, Postgres, encryption keys, and retention                  |
| `ricochet-execution`              | Run content on the host, in containers, or on Kubernetes                                    |
| `ricochet-monitoring`             | Set up metrics, traces, logs, and the audit log                                             |
| `ricochet-licensing`              | Compare editions and add a license                                                          |
| `ricochet-server-troubleshooting` | Fix startup, sign-in, and deployment problems                                               |

---

## Support

Ask questions in [GitHub Discussions](https://github.com/orgs/ricochet-rs/discussions), on [Discord](https://discord.gg/ctWt3du7aw), or on [Matrix](https://matrix.ricochet.rs), or email contact@ricochet.rs.

---

## License

[MIT](LICENSE)

---

<h3 align="center">🚧 For Internal Development 🚧</h3>

## Repository layout

```text
package.json                        pi package manifest (`pi.skills`, `pi.extensions`)
pi/ricochet-mcp.ts                  pi extension that starts `ricochet mcp`
.claude-plugin/marketplace.json     Claude Code marketplace
.agents/plugins/marketplace.json    Codex marketplace
plugins/
├── ricochet/
│   ├── plugin.json                 Codex manifest
│   ├── .claude-plugin/plugin.json  Claude Code manifest
│   ├── skills/
│   └── evals/
└── ricochet-admin/
    ├── plugin.json
    ├── .claude-plugin/plugin.json
    ├── skills/
    └── evals/
```

Each skill is a folder with a `SKILL.md`, optional `references/`, and, in `ricochet-admin`, `agents/openai.yaml` for Codex.

## Development

Validate the Claude Code manifests:

```sh
claude plugin validate .
claude plugin validate plugins/ricochet
claude plugin validate plugins/ricochet-admin
```

Check that each skill loads for the prompts it should answer:

```sh
claude plugin eval plugins/ricochet
claude plugin eval plugins/ricochet-admin
```

When a CLI command, flag, or error message changes, update `ricochet-cli` in the same release.
Bump `version` in both manifests of a plugin when its skills change.

---

## Agent discovery package

`discovery/` is `@ricochet-rs/agent-discovery`, an Astro integration that docs.ricochet.rs and ricochet.rs both install with `bun add github:ricochet-rs/skills`.
On every build it publishes the same agent files on both sites:

- `robots.txt` with Content Signals and named AI crawlers
- a markdown twin of every page, `llms.txt`, and `llms-full.txt`
- `/.well-known/agent-skills/`, with every skill in this repository downloaded fresh from `main`
- `/.well-known/api-catalog`, `/openapi.json`, and `/.well-known/ai-catalog.json`

Each eval prompt becomes an example query for the skill its grader loads, so a new eval also improves `ai-catalog.json`.
Change the shared crawler list, Content Signals, and link relations in `discovery/policy.ts` and `discovery/artifacts.ts`.

`discovery/` is library code for the Astro integration, not a pi extension, so the pi manifest exposes only the skills and `pi/ricochet-mcp.ts`.

```sh
bun install
bun test discovery
bunx tsc --noEmit
```

---

<h3 align="center"> ⚠️ Not for human consumption! ⚠️ </h3>

This section is for AI assistants and Anthropic plugin review specifically.

## MCP server tools

The server offers six tools, which only read: `list_items`, `get_ricochet_toml`, `list_deployments`, `get_deployment`, `list_deployment_logs`, and `list_instances`.

`ricochet-install` downloads the server packages from `dl.ricochet.rs`, pinned to a version and SHA-256 listed in [releases.json](https://ricochet.rs/releases.json).
It pins the `reg.ricochet.rs/ricochet/ricochet-server` image by digest, and the `ghcr.io/ricochet-rs/ricochet-helm` chart by version.
Renovate keeps these pins current.
