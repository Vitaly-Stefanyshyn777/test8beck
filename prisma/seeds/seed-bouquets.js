const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  const menuItems = [
    {
      name: 'Бургер Делюкс',
      description: 'Яловичина, сир чедер, соус, овочі',
      price: 320,
      category: 'Бургери',
      imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900',
    },
    {
      name: 'Маргарита',
      description: 'Томатний соус, моцарела, базилік',
      price: 360,
      category: 'Піца',
      imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900',
    },
    {
      name: 'Салат Цезар',
      description: 'Курка, салат ромен, пармезан, соус цезар',
      price: 210,
      category: 'Салати',
      imageUrl: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=900',
    },
    {
      name: 'Лимонад',
      description: 'Домашній лимонад з м’ятою',
      price: 75,
      category: 'Напої',
      imageUrl: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?w=900',
    },
    {
      name: 'Чізкейк',
      description: 'Ніжний сирний десерт',
      price: 170,
      category: 'Десерти',
      imageUrl: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=900',
    },
    {
      name: 'Криcпі Чікен',
      description: 'Хрустка курка, соус, салат',
      price: 310,
      category: 'Бургери',
      imageUrl: 'https://images.unsplash.com/photo-1567620832903-c7f7a1e6c3b1?w=900',
    },
  ];

  for (const b of menuItems) {
    await prisma.product.upsert({
      where: { name: b.name },
      update: b,
      create: { ...b, isActive: true },
    });
  }

  console.log('✅ Seeded menu items');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
