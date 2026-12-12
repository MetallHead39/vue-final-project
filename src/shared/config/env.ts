export const ENV = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'https://dogapi.dog/api/v2',
} as const
