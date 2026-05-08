import { z } from 'zod';
import type { ToolDefinition } from '@mcp-factory/runtime';
import type { Env } from '../types/env.js';

// TODO: define the input schema for search_programs
const schema = z.object({});

const searchProgramsTool: ToolDefinition<z.infer<typeof schema>, Env> = {
  name: 'search_programs',
  description: 'Search for government programs and public support systems.',
  schema,
  handler: async (_args, context) => {
    // TODO: implement search_programs
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            message: 'search_programs is not yet implemented.',
            plan: context.agent.plan,
          }),
        },
      ],
    };
  },
};

export default searchProgramsTool;
