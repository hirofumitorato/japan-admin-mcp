import { PricingConfig } from '@mcp-factory/runtime';

// Generated from mcp.config.ts — run `npm run update:mcp-docs japan-admin-mcp` to refresh.
export const pricingConfig: PricingConfig = {
  free: {
    tools: ['search_subsidies', 'search_programs'],
  },
  pro: {
    tools: ['recommend_subsidies', 'analyze_eligibility', 'notify_deadlines', 'check_compatibility'],
  },
  enterprise: {
    tools: [],
  },
};
