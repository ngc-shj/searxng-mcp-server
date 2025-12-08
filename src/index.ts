#!/usr/bin/env node

import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { createSearXNGServer } from "./server.js";

/**
 * Start the SearXNG MCP server
 */
async function main() {
  const transport = new StdioServerTransport();
  const server = createSearXNGServer();
  await server.connect(transport);
  console.error("SearXNG MCP Server started");
}

main().catch((error) => {
  console.error("Fatal error:", error);
  process.exit(1);
});
