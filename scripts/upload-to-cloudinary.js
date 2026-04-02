require('dotenv').config();

const cloudinary = require('cloudinary').v2;

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

async function uploadImages() {
  try {
    console.log('Fetching images from Cloudinary folder: samples/food...');

    const resources = await cloudinary.search
      .expression('folder:samples/food')
      .execute();

    for (const resource of resources.resources) {
      console.log(`Image found: ${resource.public_id}`);
    }

    console.log('All images fetched successfully!');
  } catch (error) {
    console.error('Error fetching images from Cloudinary:', error);
  }
}

uploadImages();