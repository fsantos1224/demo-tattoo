import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const targetDir = path.resolve(__dirname, '../public/images');

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

const assets = [
  { name: 'logo-header.svg', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/63628a908a962d11f688343e_logo-header-tattooist-webflow-template.svg' },
  { name: 'icon-cart.svg', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6363d1ee548d0bc4187145cb_icon-cart-home-header-tattooist-webflow-template.svg' },
  { name: 'logo-hero-original.png', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6362a060374a680b5c3fae76_logo-home-hero-tattooist-webflow-template.png' },
  { name: 'icon-artists.svg', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6362b7acb721bd5ab7a6b997_icon-professional-tattoo-artists-tattooist-webflow-template.svg' },
  { name: 'icon-designs.svg', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6362b85cc761f656cd635a2f_icon-premium-designs-tattooist-webflow-template.svg' },
  { name: 'why-us-up.jpg', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6362bc3a47137085c8a9e712_image-why-choosing-us-up-tattooist-webflow-template.jpg' },
  { name: 'why-us-down.jpg', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6362bc3aedb1b7185dc1a85d_image-why-choosing-us-down-tattooist-webflow-template.jpg' },
  { name: 'floating-tattoo-machine.svg', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6362c33c471370762daa71ff_floating-item-tattoo-machine-tattooist-webflow-template.svg' },
  { name: 'icon-diamond.svg', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6362c5c44ef2fe6b79eb48fc_icon-diamond-about-our-services-tattooist-webflow-template.svg' },
  { name: 'service-tattoo.svg', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/638e653ab58840e6513e2a8d_icon-1-services-team-tattooist-template.svg' },
  { name: 'service-piercing.svg', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/638e653a5332d441389a9236_icon-2-services-team-tattooist-template.svg' },
  { name: 'service-removal.svg', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/638e653aed8f00e50cc4f6e4_icon-3-services-team-tattooist-template.svg' },
  { name: 'video-bg.jpg', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/636303f502afd8e2ba9e8a97_man-drawing-sketch-tablet-tattooist-webflow-template.jpg' },
  { name: 'icon-play.svg', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6362d257e12b32af58eb74ad_icon-play-video-tattooist-webflow-template.svg' },
  { name: 'portfolio-main.png', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6362d474dd7fca16d925ce02_image-take-a-look-at-our-tattoo-portfolio-tattooist-webflow-template.png' },
  { name: 'floating-dragon.png', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/636e804e0ab43e61ab85a2ca_floating-item-dragon-tattoo-tattooist-webflow-template.png' },
  { name: 'floating-razor.svg', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6362e1a34c352252ace8e737_floating-item-razor-tattooist-webflow-template.svg' },
  { name: 'product-ink-100ml.png', url: 'https://cdn.prod.website-files.com/63627969e697b61273d5987b/638ea14516f537e6dca333ef_image-8-shop-tattooist-template.png' },
  { name: 'product-ink-500ml.png', url: 'https://cdn.prod.website-files.com/63627969e697b61273d5987b/638ea0d25913fea0f9e7e0f7_image-1-shop-tattooist-template.png' },
  { name: 'product-ink-colorpack.png', url: 'https://cdn.prod.website-files.com/63627969e697b61273d5987b/638ea0b4a79d037fa2b8a080_image-2-shop-tattooist-template.png' },
  { name: 'product-machine-modelx.png', url: 'https://cdn.prod.website-files.com/63627969e697b61273d5987b/638ea08a5e2d47974300e6a5_image-3-shop-tattooist-template.png' },
  { name: 'floating-heart.png', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/636e80cbf00394b8a12ccbb5_floating-item-heart-tattoo-tattooist-webflow-template.png' },
  { name: 'avatar-1.png', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6362ebb9f26ed290e8db94b3_avatar-circle-jonn-carter-tattooist-x-webflow-template.png' },
  { name: 'avatar-2.png', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6362ebc4756e5fb67739f4b2_avatar-circle-sophie-moore-tattooist-x-webflow-template.png' },
  { name: 'avatar-3.png', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6362ebcd4c35222503e9937b_avatar-circle-tomas-smith-tattooist-x-webflow-template.png' },
  { name: 'testimonial-1.jpg', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6362e826cbf52c5749b5a3f4_image-great-tattoo-artists-what-our-clients-say-tattooist-webflow-template.jpg' },
  { name: 'testimonial-2.jpg', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6362ea1f926122648ff9ae31_image-beautiful-tattoo-artworks-what-our-clients-say-tattooist-webflow-template.jpg' },
  { name: 'testimonial-3.jpg', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6362ea58e2391ee628eb959e_image-one-of-the-best-tattoo-studios-what-our-clients-say-tattooist-webflow-template.jpg' },
  { name: 'icon-instagram.png', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6362f8d7466c5a9fa478a8c4_icon-instagram-tattooist-x-webflow-template.png' },
  { name: 'insta-1.jpg', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6362fb0144a39fba07f43772_image-instagram-tattoo-top-1-tattooist-webflow-template.jpg' },
  { name: 'insta-2.jpg', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6362fb1459bc667d6be4896a_image-instagram-tattoo-top-2-tattooist-webflow-template.jpg' },
  { name: 'insta-3.jpg', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6362fb2bf0734051b2c3f53e_image-instagram-tattoo-bottom-1-tattooist-webflow-template.jpg' },
  { name: 'insta-4.jpg', url: 'https://cdn.prod.website-files.com/63627969e697b69f5ad5987a/6362fb2bec4492fbd8501347_image-instagram-tattoo-bottom-2-tattooist-webflow-template.jpg' }
];

async function run() {
  for (const asset of assets) {
    try {
      const res = await fetch(asset.url);
      if (!res.ok) throw new Error(`Status ${res.status}`);
      const buffer = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(path.join(targetDir, asset.name), buffer);
      console.log(`Downloaded ${asset.name}`);
    } catch (err) {
      console.error(`Error downloading ${asset.name}:`, err.message);
    }
  }
}

run();
