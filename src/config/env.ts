// Environment configuration
// This file provides typed access to environment variables

interface EnvConfig {
  // EmailJS
  emailjs: {
    serviceId: string;
    templateId: string;
    publicKey: string;
  };
  // Gemini AI
  gemini: {
    apiKey: string;
  };
  // App
  app: {
    isDev: boolean;
    isProd: boolean;
  };
}

export const env: EnvConfig = {
  emailjs: {
    serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
    templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
    publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
  },
  gemini: {
    apiKey: import.meta.env.VITE_GEMINI_API_KEY || '',
  },
  app: {
    isDev: import.meta.env.DEV,
    isProd: import.meta.env.PROD,
  },
};
