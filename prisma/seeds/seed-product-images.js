const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

const IMAGES_BY_CATEGORY = {
  Бургери: [
    'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900',
    'https://images.unsplash.com/photo-1567620832903-c7f7a1e6c3b1?w=900',
  ],
  Піца: [
    'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900',
    'https://images.unsplash.com/photo-1548365328-9f547fb0955e?w=900',
  ],
  Салати: [
    'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=900',
    'https://images.unsplash.com/photo-1547592180-85f173990554?w=900',
  ],
  Напої: [
    'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=900',
    'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=900',
  ],
  Десерти: [
    'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=900',
    'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=900',
  ],
};

function pickImage(category) {
  const list = IMAGES_BY_CATEGORY[category] || IMAGES_BY_CATEGORY['Бургери'];
  return list[Math.floor(Math.random() * list.length)];
}

async function main() {
  const products = await prisma.product.findMany({
    where: { OR: [{ imageUrl: null }, { imageUrl: '' }] },
  });
  for (const p of products) {
    const imageUrl = pickImage(p.category || 'Бургери');
    await prisma.product.update({ where: { id: p.id }, data: { imageUrl } });
  }
  console.log(`✅ Updated ${products.length} products with placeholder images`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
