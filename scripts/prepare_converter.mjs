import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 1. Retry icon-artists.svg
try {
  const res = await fetch('https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6362b7acb721bd5ab7a6b997_icon-professional-tattoo-artists-tattooist-webflow-template.svg');
  if (res.ok) {
    const buf = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(path.resolve(__dirname, '../public/images/icon-artists.svg'), buf);
    console.log('Downloaded icon-artists.svg');
  }
} catch (e) {
  console.error('icon-artists err', e.message);
}

// 2. Prepare converter HTML with base64 PNG
const pngPath = 'C:/Users/Fabio/.gemini/antigravity-cli/brain/62e77e05-34a6-4388-af0e-e714d8b25604/.user_uploaded/uploaded_media_1795662925427.png';
const pngBuffer = fs.readFileSync(pngPath);
const base64 = pngBuffer.toString('base64');

const html = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"></head>
<body style="background:transparent;margin:0;">
<img id="img" src="data:image/png;base64,${base64}" />
<canvas id="c"></canvas>
<script>
window.isConverted = false;
window.webpData = '';
const img = document.getElementById('img');
img.onload = () => {
  const c = document.getElementById('c');
  c.width = img.naturalWidth;
  c.height = img.naturalHeight;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0);
  window.webpData = c.toDataURL('image/webp', 0.95);
  window.isConverted = true;
};
</script>
</body>
</html>`;

fs.writeFileSync(path.resolve(__dirname, 'converter.html'), html);
console.log('Prepared converter.html');
