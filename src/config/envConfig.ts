const envConfig = {
  baseAPI: process.env.NEXT_PUBLIC_BASE_API?.replace(/\/$/, ""),
};

export default envConfig;
