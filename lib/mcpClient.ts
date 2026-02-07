import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

async function callMathTool(
  toolName: string,
  a: number,
  b: number
): Promise<string> {
  console.log(`[Client] Starting ${toolName}, a=`, a, "b=", b);
  
  const transport = new StdioClientTransport({
    command: "node",
    args: ["dist/mcp-server.js"],
  });

  const client = new Client(
    {
      name: "nextjs-host",
      version: "1.0.0",
    },
    {
      capabilities: {},
    },
  );

  try {
    console.log("[Client] Connecting to server...");
    await client.connect(transport);
    console.log("[Client] Connected! Sending request...");

    // Call the tool
    const result = await (client as any).callTool({
      name: toolName,
      arguments: { a, b },
    });

    console.log("[Client] Got response:", result);
    const content = (result.content as Array<{ text: string }>)[0];
    return content.text || String(result);
  } finally {
    console.log("[Client] Closing client...");
    await client.close();
  }
}

export async function callAddTool(a: number, b: number): Promise<string> {
  return callMathTool("add", a, b);
}

export async function callMultiplyTool(
  a: number,
  b: number
): Promise<string> {
  return callMathTool("multiply", a, b);
}
