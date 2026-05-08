import type { McpManifest } from '@mcp-factory/runtime';

/**
 * mcp.config.ts — single source of truth for japan-admin-mcp.
 *
 * Edit this file to:
 *   - add / remove tools
 *   - change plan gating
 *   - add required env vars
 *
 * Then run:
 *   npm run update:mcp-docs japan-admin-mcp
 *
 * to regenerate README.md, smithery.yaml, src/types/env.ts, and src/config.ts.
 */
const manifest: McpManifest = {
  name: 'japan-admin-mcp',
  description: 'Japanese government administration and subsidy search MCP for AI agents.',

  env: [
    {
      name: 'E_GOV_API_KEY',
      required: false,
      description: 'e-Gov API key for accessing government open data.',
    },
    {
      name: 'METI_API_KEY',
      required: false,
      description: 'METI (Ministry of Economy) API key for subsidy data.',
    },
  ],

  pricing: {
    free: ['search_subsidies', 'search_programs'],
    pro: ['recommend_subsidies', 'analyze_eligibility', 'notify_deadlines', 'check_compatibility'],
    enterprise: [],
  },

  tools: [
    {
      name: 'search_subsidies',
      description: 'Search for available government subsidies and grants for businesses and individuals.',
      plan: 'free',
      importPath: './src/tools/searchSubsidies',
    },
    {
      name: 'search_programs',
      description: 'Search for government programs and public support systems.',
      plan: 'free',
      importPath: './src/tools/searchPrograms',
    },
    {
      name: 'recommend_subsidies',
      description: 'AI-powered recommendation of the most relevant subsidies based on business profile.',
      plan: 'pro',
      importPath: './src/tools/recommendSubsidies',
    },
    {
      name: 'analyze_eligibility',
      description: 'Analyze application requirements and eligibility criteria for a given subsidy.',
      plan: 'pro',
      importPath: './src/tools/analyzeEligibility',
    },
    {
      name: 'notify_deadlines',
      description: 'Retrieve upcoming application deadlines for subsidies and government programs.',
      plan: 'pro',
      importPath: './src/tools/notifyDeadlines',
    },
    {
      name: 'check_compatibility',
      description: 'AI-powered compatibility check between a company profile and available subsidies.',
      plan: 'pro',
      importPath: './src/tools/checkCompatibility',
    },
  ],
};

export default manifest;
