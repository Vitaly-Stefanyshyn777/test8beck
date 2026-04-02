import { v2 as cloudinary } from 'cloudinary';
import fs from 'fs';
import path from 'path';

// Load .env for local runs (node dist/scripts/...)
// eslint-disable-next-line @typescript-eslint/no-var-requires
require('dotenv').config();

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const imagesDir = path.join(process.cwd(), 'public/images/products');
const outDir = path.join(process.cwd(), 'storage');
const outManifestPath = path.join(outDir, 'cloudinary-products.json');

// Cloudinary інколи відхиляє SVG (особливо з emoji/шрифтами).
// Тому для “картинок-продуктів” вантажимо реальні фото з URL, а локальний PNG — як файл.
const REMOTE_IMAGES: Record<string, string> = {
  'burger-deluxe.svg':
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1200&auto=format&fit=crop&q=80',
  cheeseburger:
    'https://images.unsplash.com/photo-1550547660-d9450f859349?w=1200&auto=format&fit=crop&q=80',
  'cheeseburger.svg':
    'https://images.unsplash.com/photo-1550547660-d9450f859349?w=1200&auto=format&fit=crop&q=80',
  'fries.svg':
    'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=1200&auto=format&fit=crop&q=80',
  'hot-dog.svg':
    'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=1200&auto=format&fit=crop&q=80',
  'shawarma-wrap.svg':
    'https://picsum.photos/seed/fastfood-shawarma-wrap/1200/800',
  'taco.svg':
    'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?w=1200&auto=format&fit=crop&q=80',
  'milkshake.svg':
    'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=1200&auto=format&fit=crop&q=80',
  'donut.svg':
    'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=1200&auto=format&fit=crop&q=80',
  'ice-cream.svg':
    'https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=1200&auto=format&fit=crop&q=80',
  'ff-crispy-chicken.svg':
    'https://picsum.photos/seed/fastfood-crispy-chicken/1200/800',
  'ff-nuggets.svg':
    'https://picsum.photos/seed/fastfood-nuggets/1200/800',
  'ff-onion-rings.svg':
    'https://picsum.photos/seed/fastfood-onion-rings/1200/800',
  'ff-sauce-cheese.svg':
    'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=1200&auto=format&fit=crop&q=80',
  'ff-sauce-bbq.svg':
    'https://picsum.photos/seed/fastfood-sauce-bbq/1200/800',
  'ff-pizza-meat-lovers.svg':
    'https://picsum.photos/seed/fastfood-pizza-meat-lovers/1200/800',
  'ff-salad-nicoise.svg':
    'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=1200&auto=format&fit=crop&q=80',
  'ff-orange-juice.svg':
    'https://picsum.photos/seed/fastfood-orange-juice/1200/800',
  'ff-espresso.svg':
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=1200&auto=format&fit=crop&q=80',
  'ff-cappuccino.svg':
    'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=1200&auto=format&fit=crop&q=80',
  'ff-syrnyky.svg':
    'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200&auto=format&fit=crop&q=80',
};

const TARGET_KEYS = [
  'xskx.png',
  'burger-deluxe.svg',
  'cheeseburger.svg',
  'fries.svg',
  'hot-dog.svg',
  'shawarma-wrap.svg',
  'taco.svg',
  'milkshake.svg',
  'donut.svg',
  'ice-cream.svg',
  'ff-crispy-chicken.svg',
  'ff-nuggets.svg',
  'ff-onion-rings.svg',
  'ff-sauce-cheese.svg',
  'ff-sauce-bbq.svg',
  'ff-pizza-meat-lovers.svg',
  'ff-salad-nicoise.svg',
  'ff-orange-juice.svg',
  'ff-espresso.svg',
  'ff-cappuccino.svg',
  'ff-syrnyky.svg',
] as const;

async function uploadImages() {
  try {
    if (!process.env.CLOUDINARY_CLOUD_NAME) {
      throw new Error('Missing CLOUDINARY_CLOUD_NAME');
    }
    if (!process.env.CLOUDINARY_API_KEY) {
      throw new Error('Missing CLOUDINARY_API_KEY');
    }
    if (!process.env.CLOUDINARY_API_SECRET) {
      throw new Error('Missing CLOUDINARY_API_SECRET');
    }

    const manifest: Record<string, string> = {};

    if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });

    for (const key of TARGET_KEYS) {
      const folder = process.env.CLOUDINARY_FOLDER || 'delivery-app-fastfood';
      const publicId = path.parse(key).name;

      try {
        // 1) Локальний PNG
        if (key.endsWith('.png')) {
          const filePath = path.join(imagesDir, key);
          console.log(`Uploading file ${key}...`);
          const result = await cloudinary.uploader.upload(filePath, {
            folder,
            public_id: publicId,
            overwrite: true,
            resource_type: 'image',
          });
          console.log(`Uploaded: ${result.secure_url}`);
          manifest[key] = result.secure_url;
          continue;
        }

        // 2) Фото по URL
        const url = REMOTE_IMAGES[key];
        if (!url) {
          console.warn(`Skip ${key}: missing remote URL mapping`);
          continue;
        }
        console.log(`Uploading url for ${key}...`);
        const result = await cloudinary.uploader.upload(url, {
          folder,
          public_id: publicId,
          overwrite: true,
          resource_type: 'image',
        });
        console.log(`Uploaded: ${result.secure_url}`);
        manifest[key] = result.secure_url;
      } catch (e) {
        console.error(`Failed to upload ${key}:`, e);
      }
    }

    fs.writeFileSync(outManifestPath, JSON.stringify(manifest, null, 2), 'utf8');
    console.log(`✅ Wrote manifest: ${outManifestPath}`);
    console.log('All images uploaded successfully!');
  } catch (error) {
    console.error('Error uploading images:', error);
  }
}

uploadImages();