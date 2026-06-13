import { db } from '@/lib/db'

async function seed() {
  // Clean existing products
  await db.product.deleteMany()

  const products = [
    {
      name: 'Mezcal Espadín Joven',
      subtitle: 'Mezcal Artesanal Embotellado',
      description:
        'Elaborado con maguey Espadín maduro por el maestro mezcalero Carlos Rodríguez en nuestro palenque de Santana del Río. Cocido en hornos cónicos de piedra, molido con tahona, fermentado naturalmente y destilado en alambiques de cobre. Sabor fresco con notas herbales y cítricas que capturan la esencia de Oaxaca.',
      alcohol: '45% Alc. Vol.',
      volume: '750 ml',
      origin: 'Santana del Río, Oaxaca',
      category: 'embotellado',
      image: '/mezcal-bottle.png',
      featured: true,
      order: 1,
      active: true,
    },
    {
      name: 'Mezcal a Granel',
      subtitle: 'Mezcal Artesanal a Granel',
      description:
        'El mismo mezcal artesanal de calidad premium del palenque de Santana del Río, disponible a granel para quienes buscan la experiencia auténtica del mezcal oaxaqueño. Bajo la guía del maestro mezcalero Carlos Rodríguez. Ideal para eventos, restaurantes y conocedores.',
      alcohol: '45% Alc. Vol.',
      volume: 'Consultar volumen',
      origin: 'Santana del Río, Oaxaca',
      category: 'granel',
      image: '/granel.png',
      featured: false,
      order: 2,
      active: true,
    },
    {
      name: 'Crema de Maracuyá',
      subtitle: 'Crema de Mezcal',
      description:
        'Una exquisita combinación del mezcal artesanal con el toque tropical y ácido de la maracuyá fresca. Sabor suave y cremoso con un final ligeramente dulce, perfecto para disfrutar con hielo o en coctelería.',
      alcohol: 'Consultar',
      volume: 'Consultar',
      origin: 'Santana del Río, Oaxaca',
      category: 'crema',
      image: '/cremas-set.png',
      fruit: 'maracuyá',
      featured: false,
      order: 3,
      active: true,
    },
    {
      name: 'Crema de Tamarindo',
      subtitle: 'Crema de Mezcal',
      description:
        'La dulzura ácida del tamarindo se funde con el carácter ahumado del mezcal artesanal, creando una crema sedosa y equilibrada. Una experiencia de sabor que evoca los sabores tradicionales de Oaxaca.',
      alcohol: 'Consultar',
      volume: 'Consultar',
      origin: 'Santana del Río, Oaxaca',
      category: 'crema',
      image: '/cremas-set.png',
      fruit: 'tamarindo',
      featured: false,
      order: 4,
      active: true,
    },
    {
      name: 'Crema de Nanche',
      subtitle: 'Crema de Mezcal',
      description:
        'Elaborada con nanche, la fruta amarilla y aromática del trópico oaxaqueño. Una crema con notas afrutadas y un dulzor natural que complementa perfectamente el espíritu del mezcal artesanal.',
      alcohol: 'Consultar',
      volume: 'Consultar',
      origin: 'Santana del Río, Oaxaca',
      category: 'crema',
      image: '/cremas-set.png',
      fruit: 'nanche',
      featured: false,
      order: 5,
      active: true,
    },
    {
      name: 'Crema de Jamaica',
      subtitle: 'Crema de Mezcal',
      description:
        'La flor de jamaica aporta su característico color rubí y su acidez refrescante a esta crema de mezcal. Un equilibrio perfecto entre lo floral, lo cítrico y el suave ahumado del mezcal artesanal.',
      alcohol: 'Consultar',
      volume: 'Consultar',
      origin: 'Santana del Río, Oaxaca',
      category: 'crema',
      image: '/cremas-set.png',
      fruit: 'jamaica',
      featured: false,
      order: 6,
      active: true,
    },
  ]

  for (const product of products) {
    await db.product.create({ data: product })
  }

  console.log(`✅ Seeded ${products.length} products`)
}

seed()
  .catch(console.error)
  .finally(() => db.$disconnect())
