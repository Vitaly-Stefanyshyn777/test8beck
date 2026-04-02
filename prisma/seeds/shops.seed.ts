import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const shops = [
  {
    name: 'Київ Делівері Хаб',
    address: 'вул. Хрещатик, 22, Київ, Україна',
    rating: 5.0,
    latitude: 50.4501,
    longitude: 30.5234,
  },
  {
    name: 'Лівий Берег Кухня',
    address: 'пр. Перемоги, 15, Київ, Україна',
    rating: 5.0,
    latitude: 50.4049,
    longitude: 30.6056,
  },
  {
    name: 'Львівський Фуд Пойнт',
    address: 'вул. Шевченка, 8, Львів, Україна',
    rating: 5.0,
    latitude: 49.8397,
    longitude: 24.0297,
  },
  // Рейтинги для фільтрів 4-5 / 3-4 / 2-3
  {
    name: 'Одеса Маркет Кухня',
    address: 'вул. Дерибасівська, 10, Одеса, Україна',
    rating: 4.6,
    latitude: 46.4846,
    longitude: 30.7326,
  },
  {
    name: 'Дніпро Сіті Фуд',
    address: 'пр. Дмитра Яворницького, 50, Дніпро, Україна',
    rating: 3.7,
    latitude: 48.4647,
    longitude: 35.0462,
  },
  {
    name: 'Харків Стріт Фуд',
    address: 'вул. Сумська, 1, Харків, Україна',
    rating: 2.8,
    latitude: 49.9935,
    longitude: 36.2304,
  },
];

export async function seedShops() {
  for (const shop of shops) {
    await prisma.shop.upsert({
      where: { name: shop.name },
      update: shop,
      create: shop,
    });
  }
}
