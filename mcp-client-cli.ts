#!/usr/bin/env node
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
import * as readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function question(prompt: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function main() {
  console.log("🔌 MCP Client - Interactive Tool Tester");
  console.log("=====================================\n");

  const transport = new StdioClientTransport({
    command: "node",
    args: ["dist/mcp-server.js"],
  });

  const client = new Client(
    {
      name: "mcp-cli-client",
      version: "1.0.0",
    },
    {
      capabilities: {},
    }
  );

  try {
    console.log("[*] Connecting to MCP server...\n");
    await client.connect(transport);
    console.log("✓ Connected!\n");

    // List available tools
    const toolsResult = await (client as any).listTools();
    const tools = toolsResult.tools;

    console.log("📋 Available Tools:");
    tools.forEach((tool: any, idx: number) => {
      console.log(`  ${idx + 1}. ${tool.name} - ${tool.description}`);
      if (tool.inputSchema?.properties) {
        const params = Object.keys(tool.inputSchema.properties).join(", ");
        console.log(`     Parameters: ${params}`);
      }
    });
    console.log();

    // Interactive loop
    while (true) {
      const toolName = await question(
        '📍 Enter tool name (or "exit" to quit): '
      );

      if (toolName.toLowerCase() === "exit") {
        console.log("👋 Goodbye!");
        break;
      }

      const tool = tools.find((t: any) => t.name === toolName);
      if (!tool) {
        console.log("❌ Tool not found!\n");
        continue;
      }

      // Build arguments
      const args: Record<string, any> = {};
      if (tool.inputSchema?.properties) {
        for (const [paramName, paramSchema] of Object.entries(
          tool.inputSchema.properties
        )) {
          const paramSchema2 = paramSchema as any;
          const type = paramSchema2.type || "string";
          const prompt = `   ${paramName} (${type}): `;
          let value = await question(prompt);

          // Type conversion
          if (type === "number") {
            args[paramName] = parseFloat(value);
          } else if (type === "boolean") {
            args[paramName] = value.toLowerCase() === "true";
          } else {
            args[paramName] = value;
          }
        }
      }

      try {
        console.log(`\n⏳ Calling ${toolName}...`);
        const result = await (client as any).callTool({
          name: toolName,
          arguments: args,
        });

        console.log("\n✅ Response:");
        console.log(JSON.stringify(result, null, 2));
        console.log();
      } catch (error) {
        console.log(`\n❌ Error calling tool:`, error);
        console.log();
      }
    }

    await client.close();
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }

  rl.close();
}

main();
