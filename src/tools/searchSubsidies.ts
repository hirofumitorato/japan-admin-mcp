import { z } from 'zod';
import type { ToolDefinition } from '@mcp-factory/runtime';
import type { Env } from '../types/env.js';

// TODO: define the input schema for search_subsidies
const schema = z.object({});

const searchSubsidiesTool: ToolDefinition<z.infer<typeof schema>, Env> = {
  name: 'search_subsidies',
  description: 'Search for available government subsidies and grants for businesses and individuals.',
  schema,
  handler: async (_args, context) => {
    // TODO: implement search_subsidies
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            message: 'search_subsidies is not yet implemented.',
            plan: context.agent.plan,
          }),
        },
      ],
    };
  },
};

export default searchSubsidiesTool;
