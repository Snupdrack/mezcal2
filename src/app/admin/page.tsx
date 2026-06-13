'use client'

import { useState, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import {
  MessageCircle,
  Plus,
  Pencil,
  Trash2,
  LogOut,
  Package,
  Eye,
  EyeOff,
  Shield,
  Loader2,
  ArrowLeft,
  Save,
  X,
} from 'lucide-react'
import Image from 'next/image'

/* ─────────────── Types ─────────────── */
interface Product {
  id: string
  name: string
  subtitle: string
  description: string
  alcohol: string
  volume: string
  origin: string
  category: string
  image: string
  featured: boolean
  fruit: string | null
  order: number
  active: boolean
  createdAt: string
  updatedAt: string
}

const CATEGORY_LABELS: Record<string, string> = {
  embotellado: 'Embotellado',
  granel: 'Granel',
  crema: 'Crema',
}

const IMAGE_OPTIONS = [
  { value: '/mezcal-bottle.png', label: 'Botella Espadín' },
  { value: '/granel.png', label: 'Mezcal a Granel' },
  { value: '/cremas-set.png', label: 'Cremas' },
  { value: '/mezcal-hero.png', label: 'Mezcal Hero' },
  { value: '/mezcal-pour.png', label: 'Mezcal Vertido' },
  { value: '/mezcal-process.png', label: 'Proceso' },
  { value: '/mezcal-agave.png', label: 'Campos de Agave' },
  { value: '/mezcal-served.png', label: 'Mezcal Servido' },
]

const EMPTY_PRODUCT = {
  name: '',
  subtitle: '',
  description: '',
  alcohol: 'Consultar',
  volume: '750 ml',
  origin: 'Mitla, Oaxaca',
  category: 'embotellado',
  image: '/mezcal-bottle.png',
  featured: false,
  fruit: '',
  order: 0,
  active: true,
}

/* ─────────────── Login Screen ─────────────── */
function LoginScreen({ onLogin }: { onLogin: (token: string) => void }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/admin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })

      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Error al iniciar sesión')
        return
      }

      onLogin(data.token)
    } catch {
      setError('Error de conexión')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-[#141414] border-[#C9A84C]/20">
        <CardHeader className="text-center pb-2">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-[#C9A84C] flex items-center justify-center">
            <Shield className="w-8 h-8 text-[#C9A84C]" />
          </div>
          <CardTitle className="font-serif text-2xl text-[#C9A84C]">Panel Admin</CardTitle>
          <p className="text-[#8A8A7A] text-sm mt-1">Mezcal Espadín — Catálogo Digital</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Label htmlFor="password" className="text-[#8A8A7A] text-sm">
                Contraseña de administrador
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ingresa la contraseña"
                className="mt-1.5 bg-[#0A0A0A] border-[#C9A84C]/20 text-[#F5F0E1] placeholder:text-[#8A8A7A]/50 focus:border-[#C9A84C]"
              />
            </div>
            {error && (
              <p className="text-red-400 text-sm text-center">{error}</p>
            )}
            <Button
              type="submit"
              disabled={loading || !password}
              className="w-full bg-[#C9A84C] hover:bg-[#E8D48B] text-black font-semibold rounded-full"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin mr-2" />
              ) : null}
              Iniciar Sesión
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

/* ─────────────── Product Form Dialog ─────────────── */
function ProductFormDialog({
  product,
  token,
  onSave,
  onCancel,
}: {
  product: Partial<Product> & { isNew?: boolean }
  token: string
  onSave: () => void
  onCancel: () => void
}) {
  const [form, setForm] = useState(product)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const isNew = !product.id

  const handleSave = async () => {
    setSaving(true)
    setError('')

    try {
      const url = isNew ? '/api/products' : `/api/products/${product.id}`
      const method = isNew ? 'POST' : 'PUT'

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...form,
          fruit: form.category === 'crema' ? form.fruit : null,
        }),
      })

      if (!res.ok) {
        const data = await res.json()
        setError(data.error || 'Error al guardar')
        return
      }

      onSave()
    } catch {
      setError('Error de conexión')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 flex items-start justify-center overflow-y-auto p-4 pt-10 pb-10"
      onClick={(e) => {
        if (e.target === e.currentTarget) onCancel()
      }}
    >
      <Card className="w-full max-w-2xl bg-[#141414] border-[#C9A84C]/20 my-auto" onClick={(e) => e.stopPropagation()}>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="font-serif text-xl text-[#C9A84C]">
            {isNew ? 'Nuevo Producto' : 'Editar Producto'}
          </CardTitle>
          <Button variant="ghost" size="icon" onClick={onCancel} className="text-[#8A8A7A] hover:text-white">
            <X className="w-5 h-5" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-5">
          {/* Name & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <Label className="text-[#8A8A7A] text-sm">Nombre *</Label>
              <Input
                value={form.name || ''}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Ej: Mezcal Espadín Joven"
                className="mt-1 bg-[#0A0A0A] border-[#C9A84C]/20 text-[#F5F0E1]"
              />
            </div>
            <div>
              <Label className="text-[#8A8A7A] text-sm">Categoría *</Label>
              <Select
                value={form.category || 'embotellado'}
                onValueChange={(v) => setForm({ ...form, category: v })}
              >
                <SelectTrigger className="mt-1 bg-[#0A0A0A] border-[#C9A84C]/20 text-[#F5F0E1]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#1A1A1A] border-[#C9A84C]/20">
                  <SelectItem value="embotellado">Embotellado</SelectItem>
                  <SelectItem value="granel">Granel</SelectItem>
                  <SelectItem value="crema">Crema</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Subtitle */}
          <div>
            <Label className="text-[#8A8A7A] text-sm">Subtítulo</Label>
            <Input
              value={form.subtitle || ''}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
              placeholder="Ej: Mezcal Artesanal Embotellado"
              className="mt-1 bg-[#0A0A0A] border-[#C9A84C]/20 text-[#F5F0E1]"
            />
          </div>

          {/* Description */}
          <div>
            <Label className="text-[#8A8A7A] text-sm">Descripción</Label>
            <Textarea
              value={form.description || ''}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              placeholder="Descripción del producto..."
              rows={3}
              className="mt-1 bg-[#0A0A0A] border-[#C9A84C]/20 text-[#F5F0E1] resize-none"
            />
          </div>

          {/* Alcohol, Volume, Origin */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <Label className="text-[#8A8A7A] text-sm">Alcohol</Label>
              <Input
                value={form.alcohol || ''}
                onChange={(e) => setForm({ ...form, alcohol: e.target.value })}
                placeholder="45% Alc. Vol."
                className="mt-1 bg-[#0A0A0A] border-[#C9A84C]/20 text-[#F5F0E1]"
              />
            </div>
            <div>
              <Label className="text-[#8A8A7A] text-sm">Volumen</Label>
              <Input
                value={form.volume || ''}
                onChange={(e) => setForm({ ...form, volume: e.target.value })}
                placeholder="750 ml"
                className="mt-1 bg-[#0A0A0A] border-[#C9A84C]/20 text-[#F5F0E1]"
              />
            </div>
            <div>
              <Label className="text-[#8A8A7A] text-sm">Origen</Label>
              <Input
                value={form.origin || ''}
                onChange={(e) => setForm({ ...form, origin: e.target.value })}
                placeholder="Mitla, Oaxaca"
                className="mt-1 bg-[#0A0A0A] border-[#C9A84C]/20 text-[#F5F0E1]"
              />
            </div>
          </div>

          {/* Image & Fruit & Order */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <Label className="text-[#8A8A7A] text-sm">Imagen</Label>
              <Select
                value={form.image || '/mezcal-bottle.png'}
                onValueChange={(v) => setForm({ ...form, image: v })}
              >
                <SelectTrigger className="mt-1 bg-[#0A0A0A] border-[#C9A84C]/20 text-[#F5F0E1]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent className="bg-[#1A1A1A] border-[#C9A84C]/20">
                  {IMAGE_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {form.category === 'crema' && (
              <div>
                <Label className="text-[#8A8A7A] text-sm">Fruta / Sabor</Label>
                <Input
                  value={form.fruit || ''}
                  onChange={(e) => setForm({ ...form, fruit: e.target.value })}
                  placeholder="Ej: maracuyá"
                  className="mt-1 bg-[#0A0A0A] border-[#C9A84C]/20 text-[#F5F0E1]"
                />
              </div>
            )}
            <div>
              <Label className="text-[#8A8A7A] text-sm">Orden</Label>
              <Input
                type="number"
                value={form.order || 0}
                onChange={(e) => setForm({ ...form, order: parseInt(e.target.value) || 0 })}
                className="mt-1 bg-[#0A0A0A] border-[#C9A84C]/20 text-[#F5F0E1]"
              />
            </div>
          </div>

          {/* Image Preview */}
          <div className="relative w-full h-40 rounded-lg overflow-hidden border border-[#C9A84C]/10 bg-[#0A0A0A]">
            <Image
              src={form.image || '/mezcal-bottle.png'}
              alt="Vista previa"
              fill
              sizes="100%"
              className="object-contain p-2"
            />
          </div>

          {/* Toggles */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Switch
                checked={form.featured || false}
                onCheckedChange={(v) => setForm({ ...form, featured: v })}
              />
              <Label className="text-[#8A8A7A] text-sm">Destacado</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch
                checked={form.active !== false}
                onCheckedChange={(v) => setForm({ ...form, active: v })}
              />
              <Label className="text-[#8A8A7A] text-sm">Visible en catálogo</Label>
            </div>
          </div>

          {error && <p className="text-red-400 text-sm text-center">{error}</p>}

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <Button
              variant="outline"
              onClick={onCancel}
              className="border-[#C9A84C]/30 text-[#C9A84C] hover:bg-[#C9A84C]/10 rounded-full"
            >
              Cancelar
            </Button>
            <Button
              onClick={handleSave}
              disabled={saving || !form.name}
              className="bg-[#C9A84C] hover:bg-[#E8D48B] text-black font-semibold rounded-full gap-2"
            >
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {isNew ? 'Crear Producto' : 'Guardar Cambios'}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

/* ─────────────── Delete Confirmation Dialog ─────────────── */
function DeleteDialog({
  product,
  token,
  onDeleted,
}: {
  product: Product
  token: string
  onDeleted: () => void
}) {
  const [open, setOpen] = useState(false)
  const [deleting, setDeleting] = useState(false)

  const handleDelete = async () => {
    setDeleting(true)
    try {
      const res = await fetch(`/api/products/${product.id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      })
      if (res.ok) {
        setOpen(false)
        onDeleted()
      }
    } catch {
      // error
    } finally {
      setDeleting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="text-red-400 hover:text-red-300 hover:bg-red-400/10 h-8 w-8">
          <Trash2 className="w-4 h-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="bg-[#141414] border-[#C9A84C]/20 text-[#F5F0E1]">
        <DialogHeader>
          <DialogTitle className="font-serif text-[#C9A84C]">Eliminar Producto</DialogTitle>
        </DialogHeader>
        <p className="text-[#8A8A7A]">
          ¿Estás seguro de eliminar <strong className="text-[#C9A84C]">{product.name}</strong>?
          Esta acción no se puede deshacer.
        </p>
        <div className="flex justify-end gap-3 mt-4">
          <Button
            variant="outline"
            onClick={() => setOpen(false)}
            className="border-[#C9A84C]/30 text-[#C9A84C] hover:bg-[#C9A84C]/10 rounded-full"
          >
            Cancelar
          </Button>
          <Button
            onClick={handleDelete}
            disabled={deleting}
            className="bg-red-500 hover:bg-red-600 text-white rounded-full gap-2"
          >
            {deleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
            Eliminar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

/* ─────────────── Admin Dashboard ─────────────── */
function AdminDashboard({
  token,
  onLogout,
}: {
  token: string
  onLogout: () => void
}) {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [filterCategory, setFilterCategory] = useState<string>('all')
  const [editingProduct, setEditingProduct] = useState<Partial<Product> & { isNew?: boolean } | null>(null)

  const fetchProducts = useCallback(async () => {
    try {
      const res = await fetch('/api/products?active=false')
      const data = await res.json()
      setProducts(data)
    } catch {
      // error
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const filteredProducts = filterCategory === 'all'
    ? products
    : products.filter((p) => p.category === filterCategory)

  const toggleActive = async (product: Product) => {
    try {
      await fetch(`/api/products/${product.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ active: !product.active }),
      })
      fetchProducts()
    } catch {
      // error
    }
  }

  const stats = {
    total: products.length,
    active: products.filter((p) => p.active).length,
    inactive: products.filter((p) => !p.active).length,
    embotellados: products.filter((p) => p.category === 'embotellado').length,
    granel: products.filter((p) => p.category === 'granel').length,
    cremas: products.filter((p) => p.category === 'crema').length,
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A]">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-[#0A0A0A]/95 backdrop-blur-md border-b border-[#C9A84C]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full border-2 border-[#C9A84C] flex items-center justify-center">
              <span className="font-serif text-[#C9A84C] text-sm font-bold">R</span>
            </div>
            <div>
              <h1 className="font-serif text-[#C9A84C] text-lg tracking-wider">Panel Admin</h1>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a href="/">
              <Button variant="outline" size="sm" className="border-[#C9A84C]/30 text-[#C9A84C] hover:bg-[#C9A84C]/10 rounded-full gap-1.5 text-xs">
                <ArrowLeft className="w-3.5 h-3.5" />
                Ver Catálogo
              </Button>
            </a>
            <Button
              variant="ghost"
              size="sm"
              onClick={onLogout}
              className="text-[#8A8A7A] hover:text-red-400 gap-1.5 text-xs"
            >
              <LogOut className="w-3.5 h-3.5" />
              Salir
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {[
            { label: 'Total', value: stats.total, color: 'text-[#C9A84C]' },
            { label: 'Activos', value: stats.active, color: 'text-green-400' },
            { label: 'Inactivos', value: stats.inactive, color: 'text-red-400' },
            { label: 'Embotellados', value: stats.embotellados, color: 'text-[#C9A84C]' },
            { label: 'Granel', value: stats.granel, color: 'text-[#C9A84C]' },
            { label: 'Cremas', value: stats.cremas, color: 'text-[#C9A84C]' },
          ].map((stat) => (
            <div key={stat.label} className="p-4 rounded-xl border border-[#C9A84C]/15 bg-[#141414] text-center">
              <p className={`font-serif text-2xl ${stat.color}`}>{stat.value}</p>
              <p className="text-[#8A8A7A] text-xs tracking-wider uppercase mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 flex-wrap">
            {[
              { value: 'all', label: 'Todos' },
              { value: 'embotellado', label: 'Embotellados' },
              { value: 'granel', label: 'Granel' },
              { value: 'crema', label: 'Cremas' },
            ].map((cat) => (
              <Button
                key={cat.value}
                variant={filterCategory === cat.value ? 'default' : 'outline'}
                size="sm"
                onClick={() => setFilterCategory(cat.value)}
                className={
                  filterCategory === cat.value
                    ? 'bg-[#C9A84C] text-black rounded-full text-xs font-semibold'
                    : 'border-[#C9A84C]/30 text-[#C9A84C] hover:bg-[#C9A84C]/10 rounded-full text-xs'
                }
              >
                {cat.label}
              </Button>
            ))}
          </div>

          <Button
            onClick={() => setEditingProduct({ ...EMPTY_PRODUCT, isNew: true })}
            className="bg-[#C9A84C] hover:bg-[#E8D48B] text-black font-semibold rounded-full gap-2"
          >
            <Plus className="w-4 h-4" />
            Nuevo Producto
          </Button>
        </div>

        {/* Products Table */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-[#C9A84C] animate-spin" />
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20 text-[#8A8A7A]">
            <Package className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p>No hay productos en esta categoría</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className={`flex items-center gap-4 p-4 rounded-xl border bg-[#141414] transition-all ${
                  product.active
                    ? 'border-[#C9A84C]/20 hover:border-[#C9A84C]/40'
                    : 'border-[#C9A84C]/5 opacity-60'
                }`}
              >
                {/* Image thumbnail */}
                <div className="w-14 h-14 rounded-lg overflow-hidden border border-[#C9A84C]/10 bg-[#0A0A0A] flex-shrink-0">
                  <Image
                    src={product.image}
                    alt={product.name}
                    width={56}
                    height={56}
                    className="object-cover w-full h-full"
                  />
                </div>

                {/* Product info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-serif text-[#C9A84C] text-sm sm:text-base truncate">
                      {product.name}
                    </h3>
                    {product.featured && (
                      <Badge className="bg-[#C9A84C] text-black text-[9px] px-1.5 py-0">
                        DESTACADO
                      </Badge>
                    )}
                    <Badge
                      variant="outline"
                      className="border-[#C9A84C]/30 text-[#C9A84C] text-[9px] px-1.5 py-0"
                    >
                      {CATEGORY_LABELS[product.category] || product.category}
                    </Badge>
                  </div>
                  <p className="text-[#8A8A7A] text-xs mt-0.5 truncate">
                    {product.subtitle} · {product.alcohol} · {product.volume}
                  </p>
                </div>

                {/* Active toggle */}
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleActive(product)}
                  className={`${
                    product.active
                      ? 'text-green-400 hover:text-green-300 hover:bg-green-400/10'
                      : 'text-[#8A8A7A] hover:text-[#C9A84C] hover:bg-[#C9A84C]/10'
                  } gap-1 text-xs`}
                >
                  {product.active ? (
                    <><Eye className="w-3.5 h-3.5" /><span className="hidden sm:inline">Visible</span></>
                  ) : (
                    <><EyeOff className="w-3.5 h-3.5" /><span className="hidden sm:inline">Oculto</span></>
                  )}
                </Button>

                {/* Actions */}
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setEditingProduct({ ...product, isNew: false })}
                    className="text-[#C9A84C] hover:text-[#E8D48B] hover:bg-[#C9A84C]/10 h-8 w-8"
                  >
                    <Pencil className="w-4 h-4" />
                  </Button>
                  <DeleteDialog product={product} token={token} onDeleted={fetchProducts} />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Product Form Modal */}
      {editingProduct && (
        <ProductFormDialog
          product={editingProduct}
          token={token}
          onSave={() => {
            setEditingProduct(null)
            fetchProducts()
          }}
          onCancel={() => setEditingProduct(null)}
        />
      )}
    </div>
  )
}

/* ─────────────── Main Admin Page ─────────────── */
export default function AdminPage() {
  const [token, setToken] = useState<string | null>(null)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    // Check for existing session
    const savedToken = localStorage.getItem('admin_token')
    if (savedToken) {
      fetch('/api/admin', {
        headers: { Authorization: `Bearer ${savedToken}` },
      })
        .then((res) => res.json())
        .then((data) => {
          if (data.valid) {
            setToken(savedToken)
          } else {
            localStorage.removeItem('admin_token')
          }
        })
        .catch(() => localStorage.removeItem('admin_token'))
        .finally(() => {
          setChecking(false)
        })
    } else {
      // Use a microtask to avoid the lint warning
      Promise.resolve().then(() => setChecking(false))
    }
  }, [])

  const handleLogin = (newToken: string) => {
    localStorage.setItem('admin_token', newToken)
    setToken(newToken)
  }

  const handleLogout = async () => {
    if (token) {
      try {
        await fetch('/api/admin', {
          method: 'PUT',
          headers: { Authorization: `Bearer ${token}` },
        })
      } catch {
        // ignore
      }
    }
    localStorage.removeItem('admin_token')
    setToken(null)
  }

  if (checking) {
    return (
      <div className="min-h-screen bg-[#0A0A0A] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-[#C9A84C] animate-spin" />
      </div>
    )
  }

  if (!token) {
    return <LoginScreen onLogin={handleLogin} />
  }

  return <AdminDashboard token={token} onLogout={handleLogout} />
}
