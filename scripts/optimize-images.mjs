import sharp from 'sharp';
import fs from 'fs/promises';
import path from 'path';

const PROJECTS_DIR = './public/projects';
const MAX_WIDTH = 1600;
const WEBP_QUALITY = 78;
const AVIF_QUALITY = 65;

async function generateBlurDataURL(imagePath) {
  const buffer = await sharp(imagePath)
    .resize(10, 10, { fit: 'cover' })
    .toBuffer();
  return `data:image/webp;base64,${buffer.toString('base64')}`;
}

async function optimizeImages() {
  const files = await fs.readdir(PROJECTS_DIR);
  const pngFiles = files.filter(f => f.endsWith('.png'));
  
  const results = [];
  const blurDataURLs = {};
  
  for (const file of pngFiles) {
    const inputPath = path.join(PROJECTS_DIR, file);
    const baseName = file.replace('.png', '');
    const webpPath = path.join(PROJECTS_DIR, `${baseName}.webp`);
    const avifPath = path.join(PROJECTS_DIR, `${baseName}.avif`);
    
    const originalStats = await fs.stat(inputPath);
    const originalSize = originalStats.size;
    
    const metadata = await sharp(inputPath).metadata();
    const needsResize = metadata.width > MAX_WIDTH;
    
    let pipeline = sharp(inputPath);
    if (needsResize) {
      pipeline = pipeline.resize(MAX_WIDTH, null, { 
        withoutEnlargement: true,
        fit: 'inside'
      });
    }
    
    const webpBuffer = await pipeline.clone().webp({ quality: WEBP_QUALITY }).toBuffer();
    await fs.writeFile(webpPath, webpBuffer);
    
    const avifBuffer = await pipeline.clone().avif({ quality: AVIF_QUALITY }).toBuffer();
    await fs.writeFile(avifPath, avifBuffer);
    
    const blurDataURL = await generateBlurDataURL(inputPath);
    blurDataURLs[baseName] = blurDataURL;
    
    results.push({
      file,
      originalSize,
      webpSize: webpBuffer.length,
      avifSize: avifBuffer.length,
      originalWidth: metadata.width,
      resizedTo: needsResize ? MAX_WIDTH : metadata.width,
    });
    
    console.log(`✓ ${file}: ${(originalSize / 1024 / 1024).toFixed(2)}MB → WebP: ${(webpBuffer.length / 1024).toFixed(0)}KB, AVIF: ${(avifBuffer.length / 1024).toFixed(0)}KB`);
  }
  
  const totalOriginal = results.reduce((sum, r) => sum + r.originalSize, 0);
  const totalWebP = results.reduce((sum, r) => sum + r.webpSize, 0);
  const totalAVIF = results.reduce((sum, r) => sum + r.avifSize, 0);
  
  console.log('\n--- Summary ---');
  console.log(`Total Original PNGs: ${(totalOriginal / 1024 / 1024).toFixed(2)} MB`);
  console.log(`Total WebP: ${(totalWebP / 1024 / 1024).toFixed(2)} MB (${((1 - totalWebP/totalOriginal) * 100).toFixed(1)}% reduction)`);
  console.log(`Total AVIF: ${(totalAVIF / 1024 / 1024).toFixed(2)} MB (${((1 - totalAVIF/totalOriginal) * 100).toFixed(1)}% reduction)`);
  
  console.log('\n--- Blur Data URLs ---');
  console.log(JSON.stringify(blurDataURLs, null, 2));
  
  console.log('\nDeleting original PNGs...');
  for (const file of pngFiles) {
    await fs.unlink(path.join(PROJECTS_DIR, file));
    console.log(`  Deleted ${file}`);
  }
  
  console.log('\nDone!');
}

optimizeImages().catch(console.error);
