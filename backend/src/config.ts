const config = {
  port: parseInt(process.env.PORT ?? '3000', 10),
  dbAddress: process.env.DB_ADDRESS ?? '',
  uploadPath: process.env.UPLOAD_PATH ?? 'images',
  uploadPathTemp: process.env.UPLOAD_PATH_TEMP ?? 'temp',
  originAllow: process.env.ORIGIN_ALLOW ?? 'http://localhost:5173',
  authRefreshTokenExpiry: process.env.AUTH_REFRESH_TOKEN_EXPIRY ?? '7d',
  authRefreshTokenSecret: process.env.AUTH_REFRESH_TOKEN_SECRET ?? '',
  authAccessTokenExpiry: process.env.AUTH_ACCESS_TOKEN_EXPIRY ?? '10m',
  authAccessTokenSecret: process.env.AUTH_ACCESS_TOKEN_SECRET ?? '',
  saltRounds: parseInt(process.env.SALT_ROUNDS ?? '10', 10),
  maxFileSizeMb: parseInt(process.env.MAX_FILE_SIZE_MB ?? '5', 10),
};

export default config;
