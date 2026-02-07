"use server";

const runtime = "nodejs";

import { callAddTool, callMultiplyTool } from "../../lib/mcpClient";

export async function addNumbers(): Promise<string> {
  const result = await callAddTool(2, 3);
  return result;
}

export async function multiplyNumbers(): Promise<string> {
  const result = await callMultiplyTool(4, 5);
  return result;
}
