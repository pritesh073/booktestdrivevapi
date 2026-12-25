export const VAPI_CONFIG = {
  publicKey:
    import.meta.env.VITE_VAPI_PUBLIC_KEY ||
    '65580799-44a7-4be3-b5e3-bf86ede40b4b',
  assistantId:
    import.meta.env.VITE_VAPI_ASSISTANT_ID ||
    'cf62d2fd-ba60-4ece-99a0-3281f2a803ba',
} as const;
