import { db } from '@/lib/db'
import { NextResponse } from 'next/server'
import { randomUUID } from 'crypto'

const ADMIN_PASSWORD = 'espadin2026' // Cambiar en producción

// POST /api/admin/login — Iniciar sesión
export async function POST(request: Request) {
  try {
    const { password } = await request.json()

    if (password !== ADMIN_PASSWORD) {
      return NextResponse.json({ error: 'Contraseña incorrecta' }, { status: 401 })
    }

    // Create session token
    const token = randomUUID()
    const expiresAt = new Date()
    expiresAt.setHours(expiresAt.getHours() + 24) // 24 hours

    // Clean expired sessions
    await db.adminSession.deleteMany({
      where: { expiresAt: { lt: new Date() } },
    })

    // Create new session
    await db.adminSession.create({
      data: { token, expiresAt },
    })

    return NextResponse.json({ token, expiresAt })
  } catch (error) {
    console.error('Error logging in:', error)
    return NextResponse.json({ error: 'Error al iniciar sesión' }, { status: 500 })
  }
}

// GET /api/admin/verify — Verificar sesión
export async function GET(request: Request) {
  try {
    const authHeader = request.headers.get('authorization')
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ valid: false }, { status: 401 })
    }

    const token = authHeader.replace('Bearer ', '')
    const session = await db.adminSession.findUnique({ where: { token } })

    if (!session || session.expiresAt < new Date()) {
      return NextResponse.json({ valid: false }, { status: 401 })
    }

    return NextResponse.json({ valid: true })
  } catch (error) {
    console.error('Error verifying session:', error)
    return NextResponse.json({ valid: false }, { status: 500 })
  }
}

// POST /api/admin/logout — Cerrar sesión
export async function PUT(request: Request) {
  try {
    const authHeader = request.headers.get('authorization')
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.replace('Bearer ', '')
      await db.adminSession.deleteMany({ where: { token } })
    }
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ success: true })
  }
}
