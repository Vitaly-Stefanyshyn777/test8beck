const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const shops = [
  {
    name: 'Київ Делівері Хаб',
    address: 'вул. Хрещатик, 22, Київ, Україна',
    rating: 5,
    latitude: 50.4501,
    longitude: 30.5234,
  },
  {
    name: 'Лівий Берег Кухня',
    address: 'пр. Перемоги, 15, Київ, Україна',
    rating: 5,
    latitude: 50.4049,
    longitude: 30.6056,
  },
  {
    name: 'Львівський Фуд Пойнт',
    address: 'вул. Шевченка, 8, Львів, Україна',
    rating: 5,
    latitude: 49.8397,
    longitude: 24.0297,
  },
];

const products = [
  { name: 'Бургер Делюкс', price: 320, category: 'Бургери', imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800', description: 'Бургер Делюкс для швидкої доставки' },
  { name: 'Чізбургер Класичний', price: 280, category: 'Бургери', imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800', description: 'Чізбургер Класичний для швидкої доставки' },
  { name: 'Маргарита', price: 360, category: 'Піца', imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800', description: 'Маргарита для швидкої доставки' },
  { name: 'Пепероні', price: 390, category: 'Піца', imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800', description: 'Пепероні для швидкої доставки' },
  { name: 'Салат Цезар', price: 210, category: 'Салати', imageUrl: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800', description: 'Салат Цезар для швидкої доставки' },
  { name: 'Грецький салат', price: 190, category: 'Салати', imageUrl: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=800', description: 'Грецький салат для швидкої доставки' },
  { name: 'Кола', price: 65, category: 'Напої', imageUrl: 'https://images.unsplash.com/photo-1554866585-cd94860890b7?w=800', description: 'Кола для швидкої доставки' },
  { name: 'Моршинська', price: 50, category: 'Напої', imageUrl: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=800', description: 'Моршинська для швидкої доставки' },
  { name: 'Чізкейк', price: 170, category: 'Десерти', imageUrl: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800', description: 'Чізкейк для швидкої доставки' },
  { name: 'Шоколадний торт', price: 190, category: 'Десерти', imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800', description: 'Шоколадний торт для швидкої доставки' },
];

const coupons = [
  {
    code: 'WELCOME10',
    description: '-10% на перше замовлення',
    discountPercent: 10,
    imageUrl: 'https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=800',
    isActive: true,
  },
  {
    code: 'FREESHIP',
    description: 'Безкоштовна доставка (еквівалент 100 грн)',
    discountAmount: 100,
    imageUrl: 'https://images.unsplash.com/photo-1520637836862-4d197d17c88a?w=800',
    isActive: true,
  },
  {
    code: 'PIZZA15',
    description: '-15% на категорію Піца',
    discountPercent: 15,
    appliesToCategory: 'Піца',
    imageUrl: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800',
    isActive: true,
  },
];

async function main() {
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.product.deleteMany();
  await prisma.shop.deleteMany();

  for (const shop of shops) {
    await prisma.shop.create({ data: shop });
  }

  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  for (const coupon of coupons) {
    await prisma.coupon.create({ data: coupon });
  }

  console.log('✅ Demo data reset to delivery app dataset');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

