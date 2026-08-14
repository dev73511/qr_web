const baseurl = import.meta.env.VITE_API_BASE_URL;
const port = import.meta.env.VITE_API_PORT;
const isDevelopmentEnv = import.meta.env.VITE_APP_ENV;

export const apiEndPoint = isDevelopmentEnv == "development" ? `${baseurl}:${port}/api` : `${baseurl}/api`;