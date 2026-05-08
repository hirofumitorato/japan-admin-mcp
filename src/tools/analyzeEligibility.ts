import { z } from 'zod';
import type { ToolDefinition } from '@mcp-factory/runtime';
import type { Env } from '../types/env.js';

// TODO: define the input schema for analyze_eligibility
const schema = z.object({});

const analyzeEligibilityTool: ToolDefinition<z.infer<typeof schema>, Env> = {
  name: 'analyze_eligibility',
  description: 'Analyze application requirements and eligibility criteria for a given subsidy.',
  schema,
  handler: async (_args, context) => {
    // TODO: implement analyze_eligibility
    return {
      content: [
        {
          type: 'text',
          text: JSON.stringify({
            message: 'analyze_eligibility is not yet implemented.',
            plan: context.agent.plan,
          }),
        },
      ],
    };
  },
};

export default analyzeEligibilityTool;
