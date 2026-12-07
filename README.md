# Adriatec Automation

Source-available repository for reusable automation utilities and operational tooling used around Adriatec websites and Ubuntu. Machine-specific settings and runtime data remain local.

## Contents

| Path | Purpose |
|---|---|
| `scripts/site-health-check.sh` | Checks the public availability of the main Adriatec site and Web Studio site, including key pages and stylesheets |
| `tools/ubuntu-job` | Starts, lists, inspects and stops long-running local shell jobs |
| `mcp/system-manager/` | Small read-only MCP server for Ubuntu system, memory, disk, process, service and package information |
| `docs/` | Setup, safety, operation and verification notes |
| `automation-templates/` | Reusable template for documenting future automations |

## Quick start

### Site health check

Requires `curl`.

```bash
chmod +x scripts/site-health-check.sh
./scripts/site-health-check.sh
```

The script performs read-only HTTP checks. It does not log in, change website files or trigger deployments.

### Background job helper

Requires Python 3.10+.

```bash
chmod +x tools/ubuntu-job
./tools/ubuntu-job --help
```

The default job directory is `~/.local/state/adriatec-automation/background-jobs`. Override it with `ADRIATEC_JOB_ROOT`; set the command working directory with `ADRIATEC_JOB_CWD`.

Example:

```bash
./tools/ubuntu-job start --label "example" -- 'bash -lc "sleep 3; echo JOB_OK"'
./tools/ubuntu-job list
```

Use the returned job ID with `status`, `output` or `stop`.

### Read-only system MCP

See [mcp/system-manager/README.md](mcp/system-manager/README.md). The server exposes diagnostic/read-only tools only; it does not install packages, change services or execute arbitrary user-supplied shell commands.

## Security boundary

Keep this repository limited to reviewed, reusable source code and documentation; never add personal data, customer records, machine-specific configuration or secrets.

Never commit:
- API keys, passwords, access tokens, SSH keys, certificates or Cloudflare tunnel credentials.
- Device pairing tokens, private device configuration, personal IP/MAC identifiers or local network secrets.
- Personal logs, email exports, daily reports, customer records, invoices or customer addresses.
- `.env` files, `node_modules/`, virtual environments, runtime job directories or system inventories.

Private GitHub repositories are not a secret manager. Keep credentials in local protected configuration or an approved secret store, outside this repository.

The background-job helper executes shell commands supplied by its local operator. Do not expose it as a public service or pass untrusted remote input to it. Never put passwords or tokens directly in a command string: the command is stored in a protected local runner file and may appear in process or shell history.

## Scope decisions

This repository focuses on reusable technical automation. Personal daily-life routines, personal TV/phone pairing records, device tokens and machine-specific configuration are intentionally excluded. A later project can add an adapter only after it has been generalized and reviewed for secrets.

## License and intellectual property

The original source code and documentation owned or authorized for licensing by the rights holder are published under the **Adriatec Source-Available Commercial License (ASACL) v1.0**. Read the [LICENSE](LICENSE) file before using this repository.

This is a proprietary source-available license, not an OSI-approved open-source license. Commercial use, production deployment, resale, redistribution, or commercial integration requires a separate written license.

Third-party dependencies and their package metadata, as well as third-party materials and trademarks, are not relicensed by this document. Their respective rights and license terms remain applicable.

## Verification status

- Site health checker: validated against the public endpoints on the date of packaging.
- Background job CLI: adapted from the locally tested helper; run the documented smoke test on the target machine before relying on it.
- Read-only MCP example: source syntax checked; runtime connection to a separate MCP client must be configured locally.
