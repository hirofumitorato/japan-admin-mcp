// Auto-generated from mcp.config.ts — do not edit manually.
// Edit mcp.config.ts and run `npm run update:mcp-docs japan-admin-mcp` to regenerate.
import type { ToolDefinition } from '@mcp-factory/runtime';
import type { Env } from '../types/env.js';
import _tool_0 from './searchSubsidies.js';
import _tool_1 from './searchPrograms.js';
import _tool_2 from './recommendSubsidies.js';
import _tool_3 from './analyzeEligibility.js';
import _tool_4 from './notifyDeadlines.js';
import _tool_5 from './checkCompatibility.js';

export const tools: ToolDefinition<any, Env>[] = [
  _tool_0, // search_subsidies
  _tool_1, // search_programs
  _tool_2, // recommend_subsidies
  _tool_3, // analyze_eligibility
  _tool_4, // notify_deadlines
  _tool_5, // check_compatibility
];
