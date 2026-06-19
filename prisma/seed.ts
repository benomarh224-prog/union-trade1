import { db } from '@/lib/db';

async function main() {
  // Create categories
  const tablesCategory = await db.category.create({
    data: {
      name: 'Tables',
      slug: 'tables',
      description: 'Premium handcrafted tables for every room in your home',
      image: '/images/table-rustic.png',
    },
  });

  const doorsCategory = await db.category.create({
    data: {
      name: 'Doors',
      slug: 'doors',
      description: 'Stunning interior and exterior doors to transform your space',
      image: '/images/door-oak-classic.png',
    },
  });

  // Create table products
  await db.product.createMany({
    data: [
      {
        name: 'Oak Dining Table',
        description: 'A beautifully crafted dining table made from solid European oak. Features clean Scandinavian lines and a natural matte finish that highlights the wood grain. Seats 6-8 people comfortably.',
        price: 1299.00,
        image: '/images/table-oak-dining.png',
        categoryId: tablesCategory.id,
        featured: true,
        material: 'Solid European Oak',
        dimensions: '200cm x 100cm x 76cm',
        inStock: true,
      },
      {
        name: 'Rustic Farmhouse Table',
        description: 'Handcrafted from reclaimed barn wood, each table tells its own unique story. The distressed finish and sturdy construction make it perfect for family gatherings and creating lasting memories.',
        price: 1599.00,
        image: '/images/table-rustic.png',
        categoryId: tablesCategory.id,
        featured: true,
        material: 'Reclaimed Pine',
        dimensions: '220cm x 110cm x 78cm',
        inStock: true,
      },
      {
        name: 'Marble Coffee Table',
        description: 'An exquisite coffee table featuring a genuine Carrara marble top supported by brushed gold metal legs. The perfect centerpiece for any modern living room.',
        price: 849.00,
        image: '/images/table-marble.png',
        categoryId: tablesCategory.id,
        featured: true,
        material: 'Carrara Marble & Gold Metal',
        dimensions: '120cm x 60cm x 45cm',
        inStock: true,
      },
      {
        name: 'Glass Extending Table',
        description: 'A versatile extending dining table with a tempered glass top and sleek chrome legs. The clever extension mechanism allows you to seat 4-6 people effortlessly.',
        price: 999.00,
        image: '/images/table-glass.png',
        categoryId: tablesCategory.id,
        featured: false,
        material: 'Tempered Glass & Chrome',
        dimensions: '160-220cm x 90cm x 75cm',
        inStock: true,
      },
      {
        name: 'Walnut Nightstand',
        description: 'A sophisticated bedside table crafted from rich American walnut. Features two soft-close drawers and a convenient open shelf. Mid-century modern design at its finest.',
        price: 449.00,
        image: '/images/table-nightstand.png',
        categoryId: tablesCategory.id,
        featured: false,
        material: 'American Walnut',
        dimensions: '50cm x 40cm x 55cm',
        inStock: true,
      },
    ],
  });

  // Create door products
  await db.product.createMany({
    data: [
      {
        name: 'Modern White Interior Door',
        description: 'A sleek flush-panel interior door with a matte white finish. Its clean lines and minimalist design complement any contemporary interior. Available in standard and custom sizes.',
        price: 349.00,
        image: '/images/door-white-modern.png',
        categoryId: doorsCategory.id,
        featured: true,
        material: 'Engineered Wood with White Veneer',
        dimensions: '80cm x 204cm x 3.5cm',
        inStock: true,
      },
      {
        name: 'Classic Oak Panel Door',
        description: 'A timeless six-panel interior door showcasing the natural beauty of oak. The traditional design features raised panels and rich wood grain that adds warmth to any room.',
        price: 429.00,
        image: '/images/door-oak-classic.png',
        categoryId: doorsCategory.id,
        featured: true,
        material: 'Solid Oak',
        dimensions: '80cm x 204cm x 4.0cm',
        inStock: true,
      },
      {
        name: 'Frosted Glass Door',
        description: 'A contemporary interior door featuring frosted glass panels in a sleek aluminum frame. Perfect for bathrooms, offices, or any space where privacy meets modern aesthetics.',
        price: 549.00,
        image: '/images/door-glass-frosted.png',
        categoryId: doorsCategory.id,
        featured: false,
        material: 'Aluminum & Frosted Glass',
        dimensions: '80cm x 204cm x 4.5cm',
        inStock: true,
      },
      {
        name: 'Double Entry Door',
        description: 'Make a grand entrance with these stunning double entry doors. Crafted from premium mahogany with arched glass panels and ornate hardware. Designed to impress.',
        price: 2499.00,
        image: '/images/door-double-entry.png',
        categoryId: doorsCategory.id,
        featured: true,
        material: 'Solid Mahogany & Glass',
        dimensions: '150cm x 220cm x 5.0cm',
        inStock: false,
      },
      {
        name: 'Sliding Barn Door',
        description: 'Add rustic charm to your home with this sliding barn door. Made from reclaimed wood with authentic black metal hardware. The smooth sliding mechanism saves space and adds character.',
        price: 699.00,
        image: '/images/door-barn-sliding.png',
        categoryId: doorsCategory.id,
        featured: false,
        material: 'Reclaimed Wood & Black Iron',
        dimensions: '90cm x 210cm x 3.5cm',
        inStock: true,
      },
    ],
  });

  console.log('✅ Database seeded successfully!');
}

main()
  .catch(console.error)
  .finally(() => db.$disconnect());
