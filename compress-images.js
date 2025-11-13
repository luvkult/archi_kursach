import sharp from 'sharp';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const inputDir = path.join(__dirname, 'public', 'images');
const outputDir = path.join(__dirname, 'public', 'images');

async function compressImage(inputPath, outputPath) {
  try {
    const stats = await fs.promises.stat(inputPath);
    const originalSize = stats.size;
    
    await sharp(inputPath)
      .jpeg({ quality: 80, mozjpeg: true })
      .toFile(outputPath);
    
    const newStats = await fs.promises.stat(outputPath);
    const newSize = newStats.size;
    const saved = ((originalSize - newSize) / originalSize * 100).toFixed(1);
    
    console.log(`✓ ${path.basename(inputPath)}: ${(originalSize / 1024).toFixed(1)}KB → ${(newSize / 1024).toFixed(1)}KB (${saved}% saved)`);
    
    // Заменяем оригинал на сжатую версию
    await fs.promises.unlink(inputPath);
    await fs.promises.rename(outputPath, inputPath);
    
    return { originalSize, newSize };
  } catch (error) {
    console.error(`✗ Error compressing ${inputPath}:`, error.message);
    return null;
  }
}

async function compressImagesInDir(dir) {
  const files = await fs.promises.readdir(dir, { withFileTypes: true });
  
  for (const file of files) {
    const fullPath = path.join(dir, file.name);
    
    if (file.isDirectory()) {
      await compressImagesInDir(fullPath);
    } else if (file.isFile() && /\.(jpg|jpeg|png)$/i.test(file.name)) {
      const tempPath = fullPath + '.tmp';
      await compressImage(fullPath, tempPath);
    }
  }
}

async function main() {
  console.log('🖼️  Starting image compression...\n');
  
  try {
    await compressImagesInDir(inputDir);
    console.log('\n✅ Image compression completed!');
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

main();

