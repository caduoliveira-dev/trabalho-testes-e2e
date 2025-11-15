const getEnvVar = (key: string, fallback?: string): string => {
  const value = import.meta.env[key as keyof ImportMetaEnv];

  if (value === undefined || value === null || value === "") {
    if (fallback !== undefined) {
      return fallback;
    }
    throw new Error(`Variável de ambiente ${key} não definida`);
  }

  return value;
};

export const env = {
  apiBaseUrl: getEnvVar("VITE_API_BASE_URL", "http://localhost:3000"),
};

