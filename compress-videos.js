import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const execAsync = promisify(exec);
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const videosDir = path.join(__dirname, 'public', 'videos');

async function compressVideo(inputPath, outputPath) {
  try {
    const stats = await fs.promises.stat(inputPath);
    const originalSize = stats.size;
    
    // Сжимаем видео с FFmpeg
    // Используем кодек H.264 с уменьшенным битрейтом для уменьшения размера
    const command = `ffmpeg -i "${inputPath}" -c:v libx264 -crf 28 -preset medium -c:a aac -b:a 128k -movflags +faststart "${outputPath}" -y`;
    
    await execAsync(command);
    
    const newStats = await fs.promises.stat(outputPath);
    const newSize = newStats.size;
    const saved = ((originalSize - newSize) / originalSize * 100).toFixed(1);
    
    console.log(`✓ ${path.basename(inputPath)}: ${(originalSize / 1024 / 1024).toFixed(1)}MB → ${(newSize / 1024 / 1024).toFixed(1)}MB (${saved}% saved)`);
    
    // Заменяем оригинал на сжатую версию
    await fs.promises.unlink(inputPath);
    await fs.promises.rename(outputPath, inputPath);
    
    return { originalSize, newSize };
  } catch (error) {
    console.error(`✗ Error compressing ${inputPath}:`, error.message);
    return null;
  }
}

async function compressAllVideos() {
  try {
    const files = await fs.promises.readdir(videosDir);
    const videoFiles = files.filter(file => /\.(mp4|MP4)$/i.test(file));
    
    if (videoFiles.length === 0) {
      console.log('No video files found.');
      return;
    }
    
    console.log(`📹 Found ${videoFiles.length} video files to compress...\n`);
    
    for (const file of videoFiles) {
      const inputPath = path.join(videosDir, file);
      const outputPath = path.join(videosDir, file + '.tmp');
      await compressVideo(inputPath, outputPath);
    }
    
    console.log('\n✅ Video compression completed!');
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

// Проверяем наличие FFmpeg
execAsync('ffmpeg -version')
  .then(() => {
    console.log('🖥️  FFmpeg found. Starting video compression...\n');
    compressAllVideos();
  })
  .catch(() => {
    console.error('❌ FFmpeg not found!');
    console.log('\n📝 To compress videos, please:');
    console.log('   1. Install FFmpeg from https://ffmpeg.org/download.html');
    console.log('   2. Add FFmpeg to your PATH');
    console.log('   3. Run this script again\n');
    console.log('💡 Tip: You can use online tools like:');
    console.log('   - https://www.freeconvert.com/video-compressor');
    console.log('   - https://www.clipchamp.com/compress-video');
    process.exit(1);
  });

