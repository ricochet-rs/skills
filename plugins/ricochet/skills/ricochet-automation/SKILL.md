---
name: ricochet-automation
description: Use for questions about triggering an R, Python, or Julia script, a Quarto or R Markdown report, or a Jupyter notebook to run on demand or in response to an event, such as running it now, from code, from CI, or after another job finishes, including `ricochet task invoke`, the invoke API, and redeploying from CI.
---

# Trigger Ricochet from other systems

A task runs when someone presses **Run now**, on a cron schedule, or when code calls the invoke endpoint.
The `ricochet-rest-api` skill describes that endpoint.

For time-based runs, use the `ricochet-scheduling` skill instead.

Every pattern needs an API key stored as a secret, never in code.
Create one on the server's **Credentials** page with only the scopes the job needs: `content.invoke` to run tasks, `content.publish` to deploy.

## Run or redeploy from a build pipeline

Store the key as a CI secret, then sign in with `ricochet login --api-key` before running the CLI.
Fill in the version and SHA-256 of the `linux-x86_64` build from the install table in the `ricochet-cli` skill:

```yaml
# GitHub Actions
- name: Refresh the report
  run: |
    curl -fLO https://github.com/ricochet-rs/cli/releases/download/v<version>/ricochet-<version>-linux-x86_64.tar.gz
    echo "<sha256>  ricochet-<version>-linux-x86_64.tar.gz" | sha256sum -c -
    tar -xzf ricochet-<version>-linux-x86_64.tar.gz
    ./ricochet-<version>-linux-x86_64 login -S https://ricochet.example.com --api-key "${{ secrets.RICOCHET_API_KEY }}" --no-browser
    ./ricochet-<version>-linux-x86_64 task invoke 01H... --wait
```

`--wait` exits non-zero when the run fails, which fails the CI job.

To redeploy on every push, run `ricochet deploy . --follow` in the same way.
Its key needs `content.publish` to deploy and `content.read`, because `--follow` reads the install log.
The committed `_ricochet.toml` must include the item's `id`, or each run creates a new item.

## Chain tasks

To run task B after task A succeeds, end task A's script with a call that invokes task B.
Store an API key with the `content.invoke` scope on task A as an environment variable.

A failed script stops before the last line, so B runs only after A succeeds.

## Run only when something changed

Schedule a light task that checks a condition, such as a new file in a bucket or a changed row count.
It invokes the heavy task only when it finds one.

Keep what it last saw in `persistent/` so the next run can compare.
