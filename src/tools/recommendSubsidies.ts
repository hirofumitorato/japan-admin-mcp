import { z } from 'zod';
import type { ToolDefinition } from '@mcp-factory/runtime';
import type { Env } from '../types/env.js';

// TODO: define the input schema for recommend_subsidies
const schema = z.object({});

const recommendSubsidiesTool: ToolDefinition<z.infer<typeof schema>, Env> = {
  name: 'recommend_subsidies',
  description: 'AI-powered recommendation of the most relevant subsidies based on business profile.',
  schema,
  handler: async (_args, context) => {
    // TODO: implement recommend_subsidies
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            message: 'recommend_subsidies is not yet implemented.',
            plan: context.agent.plan,
          }),
        },
      ],
    };
  },
};

export default recommendSubsidiesTool;
