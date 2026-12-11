type McpServerConfig = { command: string; args?: string[] };

export default function (pi: { registerMcpServer(name: string, config: McpServerConfig): void }) {
  pi.registerMcpServer("ricochet", { command: "ricochet", args: ["mcp"] });
}
