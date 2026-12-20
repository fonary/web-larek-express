import fs from 'fs';
import path from 'path';

const copyFile = (sourcePath: string, destPath: string): void => {
  const destDir = path.dirname(destPath);

  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }

  fs.copyFileSync(sourcePath, destPath);
};

export default copyFile;
