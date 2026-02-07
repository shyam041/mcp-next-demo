import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  ListToolsRequestSchema,
  CallToolRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";

async function main() {
  console.error("[MCP Server] Starting...");
  
  const server = new Server(
    {
      name: "math-server",
      version: "1.0.0",
    },
    {
      capabilities: {
        tools: {},
      },
    },
  );

  console.error("[MCP Server] Server instance created");

  // Tool discovery
  server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
      tools: [
        {
          name: "add",
          description: "Add two numbers",
          inputSchema: {
            type: "object",
            properties: {
              a: { type: "number" },
              b: { type: "number" },
            },
            required: ["a", "b"],
          },
        },
        {
          name: "multiply",
          description: "Multiply two numbers",
          inputSchema: {
            type: "object",
            properties: {
              a: { type: "number" },
              b: { type: "number" },
            },
            required: ["a", "b"],
          },
        },
      ],
    };
  });

  // Tool execution
  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    console.error("[MCP Server] Received tool request:", request.params.name);
    
    if (request.params.name === "add") {
      const { a, b } = request.params.arguments as {
        a: number;
        b: number;
      };

      console.error(`[MCP Server] Adding ${a} + ${b}`);
      
      const result = String(a + b);
      console.error(`[MCP Server] Result: ${result}`);
      
      return {
        content: [
          {
            type: "text",
            text: result,
          },
        ],
      };
    }

    if (request.params.name === "multiply") {
      const { a, b } = request.params.arguments as {
        a: number;
        b: number;
      };

      console.error(`[MCP Server] Multiplying ${a} * ${b}`);
      
      const result = String(a * b);
      console.error(`[MCP Server] Result: ${result}`);
      
      return {
        content: [
          {
            type: "text",
            text: result,
          },
        ],
      };
    }

    console.error("[MCP Server] Unknown tool:", request.params.name);
    throw new Error("Unknown tool");
  });

  const transport = new StdioServerTransport();
  console.error("[MCP Server] Transport created, connecting...");
  
  await server.connect(transport);
  console.error("[MCP Server] Server connected and ready!");
}

main().catch(console.error);
