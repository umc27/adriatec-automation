const { Server } = require("@modelcontextprotocol/sdk/server/index.js");
const { StdioServerTransport } = require("@modelcontextprotocol/sdk/server/stdio.js");
const { CallToolRequestSchema, ListToolsRequestSchema } = require("@modelcontextprotocol/sdk/types.js");
const { execFile } = require("child_process");

const server = new Server(
  { name: "ubuntu-system-manager", version: "1.0.0" },
  { capabilities: { tools: {} } }
);

function run(command, args = []) {
  return new Promise((resolve, reject) => {
    execFile(command, args, { timeout: 15000, maxBuffer: 1024 * 1024 },
      (error, stdout, stderr) => {
        if (error) reject(new Error(stderr || error.message));
        else resolve(stdout.trim());
      });
  });
}

const tools = [
  {
    name: "system_info",
    description: "Ubuntu sistem bilgilerini gösterir.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false }
  },
  {
    name: "memory_info",
    description: "RAM ve swap kullanımını gösterir.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false }
  },
  {
    name: "disk_info",
    description: "Disk kullanımını gösterir.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false }
  },
  {
    name: "process_list",
    description: "Çalışan süreçleri gösterir.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false }
  },
  {
    name: "service_status",
    description: "Belirtilen systemd servisinin durumunu gösterir.",
    inputSchema: {
      type: "object",
      properties: {
        service: { type: "string", pattern: "^[a-zA-Z0-9_.@-]+$" }
      },
      required: ["service"],
      additionalProperties: false
    }
  },
  {
    name: "installed_packages",
    description: "APT üzerinden kurulu paketlerin listesini gösterir.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false }
  }
];

server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools }));

server.setRequestHandler(CallToolRequestSchema, async (request) => {
  const { name, arguments: args } = request.params;

  try {
    let result;

    switch (name) {
      case "system_info":
        result = await run("bash", ["-c", "hostnamectl"]);
        break;

      case "memory_info":
        result = await run("free", ["-h"]);
        break;

      case "disk_info":
        result = await run("df", ["-h"]);
        break;

      case "process_list":
        result = await run("ps", ["-eo", "pid,comm,%cpu,%mem", "--sort=-%cpu"]);
        break;

      case "service_status":
        result = await run("systemctl", ["status", "--no-pager", args.service]);
        break;

      case "installed_packages":
        result = await run("apt", ["list", "--installed"]);
        break;

      default:
        throw new Error("Bilinmeyen araç.");
    }

    return { content: [{ type: "text", text: result }] };
  } catch (error) {
    return {
      content: [{ type: "text", text: `İşlem hatası: ${error.message}` }],
      isError: true
    };
  }
});

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});