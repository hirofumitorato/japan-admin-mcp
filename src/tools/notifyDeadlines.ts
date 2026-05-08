import { z } from 'zod';
import type { ToolDefinition } from '@mcp-factory/runtime';
import type { Env } from '../types/env.js';

// TODO: define the input schema for notify_deadlines
const schema = z.object({});

const notifyDeadlinesTool: ToolDefinition<z.infer<typeof schema>, Env> = {
  name: 'notify_deadlines',
  description: 'Retrieve upcoming application deadlines for subsidies and government programs.',
  schema,
  handler: async (_args, context) => {
    // TODO: implement notify_deadlines
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            message: 'notify_deadlines is not yet implemented.',
            plan: context.agent.plan,
          }),
        },
      ],
    };
  },
};

export default notifyDeadlinesTool;
