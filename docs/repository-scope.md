# Repository scope

## Included

- Reusable local background job helper.
- Read-only Ubuntu system information MCP example.
- Read-only HTTP availability checks for Adriatec websites.
- Automation documentation and workflow template.

## Excluded intentionally

- Personal briefing/news/email routines and personal daily logs.
- TV and phone pairing tokens, local IP/MAC addresses and device-specific configuration.
- Cloudflare tunnel settings, certificates, API keys and private keys.
- The live Ubuntu MCP runtime's full `unified.js` control server and its backups. That server has broader machine-control capabilities and should be reviewed as a separate, private infrastructure project before any source export.
- `node_modules`, Python virtual environments, local databases, logs, job output and backups.
- Customer data and commercial documents.

## Future additions

Add a new automation only with:
1. A clear business purpose and owner.
2. Documented prerequisites and permissions.
3. A dry-run or read-only mode where practical.
4. Error handling and a safe stop/rollback method.
5. A verification step that checks the actual result, not just command submission.
6. A review for credentials, personal data and unintended destructive behaviour.