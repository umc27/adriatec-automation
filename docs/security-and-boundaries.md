# Security and operating boundaries

## Secrets

Do not store passwords, API keys, tokens, private keys, certificates, pairing files, tunnel credentials or production configuration in Git. This rule applies even when a repository is Private.

Keep local settings outside the repository. If an example is needed, use placeholders in a file such as `.env.example`; never copy a real local configuration and attempt to redact it afterwards.

## Logs and customer data

Do not commit:
- Shell history, terminal output, job logs or system inventories.
- Personal routines, mail contents, calendars, health records or other personal data.
- Customer contact details, property addresses, invoices, quotations or contracts.
- Device identifiers or local network details unless there is a clear business need and the information has been deliberately generalized.

## Command execution

The background-job helper is a local operator tool. It launches a Bash command and stores a runner script and output in a user-owned local directory. Treat command strings as executable code.

- Never feed untrusted web form, chat, webhook or customer input directly to it.
- Do not put secrets in command strings or command-line arguments.
- Review the command before starting it.
- Stop jobs by their returned job ID; do not guess IDs.
- Keep runtime job directories out of Git.

## MCP boundaries

The system-manager example is read-only. It uses fixed diagnostic commands and validates the requested systemd service identifier before querying status.

Do not add arbitrary command execution, file writes, service restarts, power operations or remote administration to this read-only MCP without a separate security review and explicit operational approval.

## Deployment

Website health checks in this repository are read-only. They issue HTTP GET requests only. No deployment credential or FTP/SSH configuration belongs here.