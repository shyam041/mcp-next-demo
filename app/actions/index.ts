"use server";

const runtime = "nodejs";

import { callAddTool } from "../../lib/mcpClient";

export async function addNumbers(): Promise<string> {
  const result = await callAddTool(2, 3);
  return result;
}
