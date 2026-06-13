import { db } from '@/lib/db'
import { NextResponse } from 'next/server'

// GET /api/products — Obtener todos los productos
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const activeOnly = searchParams.get('active') !== 'false'

    const products = await db.product.findMany({
      where: activeOnly ? { active: true } : undefined,
      orderBy: { order: 'asc' },
    })

    return NextResponse.json(products)
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json({ error: 'Error al obtener productos' }, { status: 500 })
  }
}

// POST /api/products — Crear producto (admin)
export async function POST(request: Request) {
  try {
    const authHeader = request.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'No autorizado' }, { status: 401 })
    }

    const token = authHeader.replace('Bearer ', '')
    const session = await db.adminSession.findUnique({ where: { token } })
    if (!session || session.expiresAt < new Date()) {
      return NextResponse.json({ error: 'Sesión expirada' }, { status: 401 })
    }

    const body = await request.json()
    const { name, subtitle, description, alcohol, volume, origin, category, image, featured, fruit, order, active } = body

    if (!name || !category) {
      return NextResponse.json({ error: 'Nombre y categoría son obligatorios' }, { status: 400 })
    }

    const product = await db.product.create({
      data: {
        name,
        subtitle: subtitle || '',
        description: description || '',
        alcohol: alcohol || 'Consultar',
        volume: volume || '750 ml',
        origin: origin || 'Mitla, Oaxaca',
        category,
        image: image || '/mezcal-bottle.png',
        featured: featured || false,
        fruit: fruit || null,
        order: order || 0,
        active: active !== undefined ? active : true,
      },
    })

    return NextResponse.json(product, { status: 201 })
  } catch (error) {
    console.error('Error creating product:', error)
    return NextResponse.json({ error: 'Error al crear producto' }, { status: 500 })
  }
}
