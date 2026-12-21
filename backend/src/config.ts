import path from 'path';

const rootDir = path.join(__dirname, '..');
const publicPath = path.join(rootDir, 'public');

const config = {
  port: parseInt(process.env.PORT ?? '3000', 10),
  dbAddress: process.env.DB_ADDRESS ?? '',
  uploadPath: path.join(publicPath, process.env.UPLOAD_PATH ?? 'images'),
  uploadPathTemp: path.join(publicPath, process.env.UPLOAD_PATH_TEMP ?? 'temp'),
  maxAgeTempMs: parseInt(process.env.TEMP_FILE_TTL_MS ?? '360000', 10),
  cronExpression: process.env.TEMP_CLEANUP_CRON ?? '* * * * *',
  originAllow: process.env.ORIGIN_ALLOW ?? 'http://localhost:5173',
  authRefreshTokenExpiry: process.env.AUTH_REFRESH_TOKEN_EXPIRY ?? '7d',
  authRefreshTokenSecret: process.env.AUTH_REFRESH_TOKEN_SECRET ?? '',
  authAccessTokenExpiry: process.env.AUTH_ACCESS_TOKEN_EXPIRY ?? '10m',
  authAccessTokenSecret: process.env.AUTH_ACCESS_TOKEN_SECRET ?? '',
  saltRounds: parseInt(process.env.SALT_ROUNDS ?? '10', 10),
  maxFileSizeMb: parseInt(process.env.MAX_FILE_SIZE_MB ?? '5', 10),
};

export { config, publicPath };
