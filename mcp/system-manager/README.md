# Read-only Ubuntu System Manager MCP

A compact MCP server exposing diagnostic tools for Ubuntu:

- System information
- Memory and swap usage
- Disk usage
- Process list
- Status of a validated systemd service name
- Installed APT packages

## Requirements

- Node.js 18+
- npm
- Network access is not required by the server after dependencies are installed.

## Install and run

```bash
cd mcp/system-manager
npm install
npm test
node index.js
```

The server uses stdio transport. Add the command to a local MCP client configuration as required by that client. Do not commit the client's private MCP configuration.

## Safety

All exposed operations are diagnostic/read-only. The service-status tool validates its service identifier before passing it as a single argument to `systemctl`. The server does not expose a general shell, file write or service-control operation.

This is an example service; runtime compatibility depends on the MCP client and Node.js version on the target machine.