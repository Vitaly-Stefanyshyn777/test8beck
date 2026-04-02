"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.seedProducts = void 0;
const client_1 = require("@prisma/client");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const prisma = new client_1.PrismaClient();
const ASSET_BASE_URL = (process.env.PUBLIC_URL ||
    process.env.ASSET_BASE_URL ||
    'http://localhost:3300').replace(/\/+$/, '');
function readCloudinaryManifest() {
    const manifestPath = process.env.CLOUDINARY_MANIFEST_PATH ||
        path_1.default.join(process.cwd(), 'storage', 'cloudinary-products.json');
    try {
        if (!fs_1.default.existsSync(manifestPath))
            return null;
        const raw = fs_1.default.readFileSync(manifestPath, 'utf8');
        const json = JSON.parse(raw);
        return json && typeof json === 'object' ? json : null;
    }
    catch (_a) {
        return null;
    }
}
const USE_CLOUDINARY_IMAGES = process.env.USE_CLOUDINARY_IMAGES === '1' ||
    process.env.USE_CLOUDINARY_IMAGES === 'true';
const cloudinaryManifest = USE_CLOUDINARY_IMAGES
    ? readCloudinaryManifest()
    : null;
function resolveProductImage(filename) {
    const cloudinaryUrl = cloudinaryManifest === null || cloudinaryManifest === void 0 ? void 0 : cloudinaryManifest[filename];
    return cloudinaryUrl || `/static/images/products/${filename}`;
}
const products = [
    {
        name: 'Бургер Делюкс',
        price: 319,
        priceOriginal: 359,
        category: 'Бургери',
        imageUrl: resolveProductImage('xskx.png'),
        description: 'Соковита котлета, чедер, соус, овочі.',
        isHit: true,
    },
    {
        name: 'Чізбургер Класичний',
        price: 289,
        category: 'Бургери',
        imageUrl: resolveProductImage('cheeseburger.svg'),
        description: 'Класичний чізбургер з чедером і маринованими огірками.',
        isHit: true,
    },
    {
        name: 'Картопля Фрі',
        price: 119,
        category: 'Снеки',
        imageUrl: resolveProductImage('fries.svg'),
        description: 'Хрустка картопля фрі з сіллю.',
        isHit: true,
    },
    {
        name: 'Хот-дог BBQ',
        price: 159,
        category: 'Снеки',
        imageUrl: resolveProductImage('hot-dog.svg'),
        description: 'Сосиска, булка бріош, BBQ соус, цибулька.',
        isNew: true,
    },
    {
        name: 'Шаурма Класична',
        price: 199,
        category: 'Стрітфуд',
        imageUrl: resolveProductImage('shawarma-wrap.svg'),
        description: 'Курка, овочі, соус, лаваш. Ситно й швидко.',
        isNew: true,
    },
    {
        name: 'Тако з куркою',
        price: 169,
        category: 'Стрітфуд',
        imageUrl: resolveProductImage('taco.svg'),
        description: 'Тако з куркою, соусом і салатом.',
    },
    {
        name: 'Мілкшейк ванільний',
        price: 139,
        category: 'Напої',
        imageUrl: resolveProductImage('milkshake.svg'),
        description: 'Ванільний молочний коктейль.',
        isHit: true,
    },
    {
        name: 'Пончик глазурований',
        price: 79,
        category: 'Десерти',
        imageUrl: resolveProductImage('donut.svg'),
        description: 'Пухкий пончик із солодкою глазур’ю.',
    },
    {
        name: 'Морозиво шоколадне',
        price: 99,
        category: 'Десерти',
        imageUrl: resolveProductImage('ice-cream.svg'),
        description: 'Порція шоколадного морозива.',
        isNew: true,
    },
    {
        name: 'Кріспі Чікен',
        price: 309,
        category: 'Бургери',
        imageUrl: resolveProductImage('ff-crispy-chicken.svg'),
        description: 'Хрустка курка, соус, салат.',
        isHit: true,
    },
    {
        name: 'Нагетси (6 шт.)',
        price: 149,
        category: 'Снеки',
        imageUrl: resolveProductImage('ff-nuggets.svg'),
        description: '6 хрустких нагетсів.',
        isHit: true,
    },
    {
        name: 'Цибулеві кільця',
        price: 129,
        category: 'Снеки',
        imageUrl: resolveProductImage('ff-onion-rings.svg'),
        description: 'Хрусткі цибулеві кільця в паніровці.',
    },
    {
        name: 'Соус Сирний',
        price: 39,
        category: 'Соуси',
        imageUrl: resolveProductImage('ff-sauce-cheese.svg'),
        description: 'Ніжний сирний соус.',
    },
    {
        name: 'Соус BBQ',
        price: 39,
        category: 'Соуси',
        imageUrl: resolveProductImage('ff-sauce-bbq.svg'),
        description: 'Копчений BBQ соус.',
    },
    {
        name: 'Піца Meat Lovers',
        price: 399,
        priceOriginal: 459,
        category: 'Піца',
        imageUrl: resolveProductImage('ff-pizza-meat-lovers.svg'),
        description: 'М’ясна піца з насиченим смаком.',
        isHit: true,
    },
    {
        name: 'Салат Нісуаз',
        price: 219,
        category: 'Салати',
        imageUrl: resolveProductImage('ff-salad-nicoise.svg'),
        description: 'Салат з тунцем та овочами.',
    },
    {
        name: 'Апельсиновий сік',
        price: 89,
        category: 'Напої',
        imageUrl: resolveProductImage('ff-orange-juice.svg'),
        description: 'Свіжий апельсиновий сік.',
    },
    {
        name: 'Еспресо',
        price: 69,
        category: 'Напої',
        imageUrl: resolveProductImage('ff-espresso.svg'),
        description: 'Міцна кава еспресо.',
    },
    {
        name: 'Капучино',
        price: 89,
        category: 'Напої',
        imageUrl: resolveProductImage('ff-cappuccino.svg'),
        description: 'Капучино з молочною пінкою.',
    },
    {
        name: 'Сирники',
        price: 169,
        category: 'Десерти',
        imageUrl: resolveProductImage('ff-syrnyky.svg'),
        description: 'Домашні сирники зі сметаною.',
    },
];
async function seedProducts() {
    for (const p of products) {
        await prisma.product.upsert({
            where: { name: p.name },
            update: Object.assign({}, p),
            create: Object.assign(Object.assign({}, p), { isActive: true }),
        });
    }
}
exports.seedProducts = seedProducts;
async function main() {
    await seedProducts();
    console.log(`✅ Seeded ${products.length} products (TS)`);
}
if (require.main === module) {
    main()
        .catch((e) => {
        console.error(e);
        process.exit(1);
    })
        .finally(async () => {
        await prisma.$disconnect();
    });
}
//# sourceMappingURL=products.seed.js.map