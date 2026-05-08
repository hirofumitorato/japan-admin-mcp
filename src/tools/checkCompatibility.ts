import { z } from 'zod';
import type { ToolDefinition } from '@mcp-factory/runtime';
import type { Env } from '../types/env.js';

// TODO: define the input schema for check_compatibility
const schema = z.object({});

const checkCompatibilityTool: ToolDefinition<z.infer<typeof schema>, Env> = {
  name: 'check_compatibility',
  description: 'AI-powered compatibility check between a company profile and available subsidies.',
  schema,
  handler: async (_args, context) => {
    // TODO: implement check_compatibility
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            message: 'check_compatibility is not yet implemented.',
            plan: context.agent.plan,
          }),
        },
      ],
    };
  },
};

export default checkCompatibilityTool;
