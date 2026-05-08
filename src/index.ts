import { createWorkerHandler } from '@mcp-factory/runtime';
import manifest from '../mcp.config.js';
import { tools } from './tools/index.js';
import type { Env } from './types/env.js';

export type { Env };

// Generated from mcp.config.ts — run `npm run update:mcp-docs japan-admin-mcp` to refresh.
export default createWorkerHandler<Env>({ manifest, tools });
