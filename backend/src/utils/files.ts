import fs from 'fs';
import path from 'path';
import cron from 'node-cron';
import { config } from '../config';
import { logger } from '../middlewares/logger';

const copyFile = (sourcePath: string, destPath: string): void => {
  const destDir = path.dirname(destPath);

  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }

  fs.copyFileSync(sourcePath, destPath);
};

const deleteFile = (sourcePath: string, fileName = ''): void => {
  fs.unlink(sourcePath, (err) => {
    if (err && err.code !== 'ENOENT') {
      logger.error({
        message: 'Ошибка при удалении файла изображения',
        fileName,
        error: err.message,
      });
    }
  });
};

const cleanTempDir = (maxAgeMs: number): number => {
  const now = Date.now();
  let deleted = 0;

  if (!fs.existsSync(config.uploadPathTemp)) {
    return deleted;
  }

  const files = fs.readdirSync(config.uploadPathTemp);

  files.forEach((file) => {
    const filePath = path.join(config.uploadPathTemp, file);
    const stats = fs.statSync(filePath);

    if (now - stats.mtimeMs > maxAgeMs) {
      fs.unlinkSync(filePath);
      deleted += 1;
    }
  });

  return deleted;
};

cron.schedule(config.cronExpression, () => {
  const deleted = cleanTempDir(config.maxAgeTempMs);
  logger.info({ message: `Удалено ${deleted} файлов в папке temp` });
});

export { copyFile, deleteFile };
