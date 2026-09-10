/**
 * 图片压缩脚本：批量优化 public/gallery 下的照片。
 * - 最大宽度限制为 1600px（不放大）
 * - 输出优化后的 JPEG（mozjpeg + progressive）
 * - 仅在体积更小时覆盖原图
 *
 * 运行：node scripts/compress-images.cjs
 */
const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const DIR = path.join(__dirname, '..', 'public', 'gallery');
const MAX_WIDTH = 1600;
const JPEG_QUALITY = 80;

function kb(bytes) {
  return `${(bytes / 1024).toFixed(0)}KB`;
}

async function main() {
  if (!fs.existsSync(DIR)) {
    console.error(`Directory not found: ${DIR}`);
    process.exit(1);
  }

  const files = fs
    .readdirSync(DIR)
    .filter((f) => /\.(jpe?g)$/i.test(f))
    .sort();

  let beforeTotal = 0;
  let afterTotal = 0;

  for (const file of files) {
    const src = path.join(DIR, file);
    const before = fs.statSync(src).size;
    beforeTotal += before;

    try {
      const input = fs.readFileSync(src);
      const base = sharp(input, { failOn: 'none' }).rotate();
      const meta = await base.metadata();

      const resized =
        meta.width && meta.width > MAX_WIDTH
          ? base.resize({ width: MAX_WIDTH, withoutEnlargement: true })
          : base;

      const jpegBuf = await resized
        .jpeg({ quality: JPEG_QUALITY, mozjpeg: true, progressive: true })
        .toBuffer();

      if (jpegBuf.length < before) {
        fs.writeFileSync(src, jpegBuf);
        afterTotal += jpegBuf.length;
        console.log(`${file}: ${kb(before)} -> ${kb(jpegBuf.length)}`);
      } else {
        afterTotal += before;
        console.log(`${file}: kept (already optimal) ${kb(before)}`);
      }
    } catch (err) {
      afterTotal += before;
      console.warn(`${file}: SKIPPED (${err.message})`);
    }
  }

  console.log('\n──────────────');
  console.log(
    `Total: ${(beforeTotal / 1024 / 1024).toFixed(1)}MB -> ${(afterTotal / 1024 / 1024).toFixed(1)}MB`
  );
}

main();
