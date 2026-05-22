import type { Recipe } from '../types.ts';

export const googleVertex: Recipe = {
  id: 'google-vertex',
  name: 'Google Vertex AI',
  tier: 'native',
  implementation: 'native-google-vertex',
  auth_env: {
    required: [],
    optional: ['GOOGLE_APPLICATION_CREDENTIALS'],
    setup_url: 'https://cloud.google.com/vertex-ai/docs/authentication',
  },
  touchpoints: {
    embedding: {
      models: ['gemini-embedding-001', 'text-embedding-004'],
      default_dims: 768,
      dims_options: [768, 1536, 3072],
      cost_per_1m_tokens_usd: 0.15,
      price_last_verified: '2026-05-22',
      // No max_batch_tokens or inter_batch_delay_ms — Vertex AI has 600 QPM
      // and no per-item counting, so the OpenAI fast path is correct here.
    },
    expansion: {
      models: ['gemini-2.0-flash', 'gemini-2.0-flash-lite', 'gemini-2.5-flash'],
      cost_per_1m_tokens_usd: 0.10,
      price_last_verified: '2026-05-22',
    },
    chat: {
      models: ['gemini-2.0-flash', 'gemini-2.5-flash', 'gemini-1.5-pro'],
      supports_tools: true,
      supports_subagent_loop: true,
      supports_prompt_cache: false,
      max_context_tokens: 1000000,
      cost_per_1m_input_usd: 0.10,
      cost_per_1m_output_usd: 0.40,
      price_last_verified: '2026-05-22',
    },
  },
  setup_hint: 'Run `gcloud auth application-default login`, set GOOGLE_CLOUD_PROJECT=<project> and GOOGLE_CLOUD_LOCATION=<region>',
};
