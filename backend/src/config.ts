const config = {
  port: parseInt(process.env.PORT ?? '3000', 10),
  dbAddress: process.env.DB_ADDRESS ?? '',
  uploadPath: process.env.UPLOAD_PATH ?? 'images',
  uploadPathTemp: process.env.UPLOAD_PATH_TEMP ?? 'temp',
  originAllow: process.env.ORIGIN_ALLOW ?? 'http://localhost:5173',
  authRefreshTokenExpiry: process.env.AUTH_REFRESH_TOKEN_EXPIRY ?? '7d',
  authAccessTokenExpiry: process.env.AUTH_ACCESS_TOKEN_EXPIRY ?? '1m',
};

export default config;
