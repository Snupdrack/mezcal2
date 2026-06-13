# Mezcal Espadín — Catálogo Digital

Catálogo digital con redirección a WhatsApp para Mezcal Espadín Artesanal de Santana del Río, Oaxaca. Palenque del maestro mezcalero Carlos Rodríguez. Punto de venta en Loma Bonita #16, Col. Shaguibloo, Mitla, Oaxaca.

## Tecnologías

- **Next.js 16** (App Router)
- **TypeScript 5**
- **Tailwind CSS 4** + **shadcn/ui**
- **React 19**

## Requisitos Previos

- Node.js 18+ o Bun
- npm, yarn, pnpm o bun

## Instalación Local

```bash
# 1. Descomprimir el proyecto
unzip mezcalfinal.zip
cd mezcalfinal

# 2. Instalar dependencias
npm install
# o con bun:
bun install

# 3. Iniciar servidor de desarrollo
npm run dev
# o con bun:
bun run dev

# 4. Abrir en el navegador
# http://localhost:3000
```

## Configuración

### Número de WhatsApp

Edita el archivo `src/app/page.tsx` y cambia los números en las constantes:

```typescript
const WHATSAPP_NUMBER_1 = '529512012826'  // Tu número principal
const WHATSAPP_NUMBER_2 = '529516510457'  // Tu número secundario
```

### Información de contacto

En `src/app/page.tsx` busca y actualiza:
- Punto de venta: "Loma Bonita #16, Col. Shaguibloo, Mitla, Oaxaca"
- Palenque: "Santana del Río, Oaxaca"
- Maestro Mezcalero: "Carlos Rodríguez"
- Teléfono: "951 201 2826"
- Productos se gestionan desde el panel admin en `/admin` (contraseña: `espadin2026`)

### Imágenes

Reemplaza las imágenes en la carpeta `public/`:
- `mezcal-bottle.png` — Imagen principal de la botella (hero y producto)
- `mezcal-hero.png` — Imagen de fondo del hero
- `cremas-set.png` — Imagen para la sección de cremas
- `granel.png` — Imagen para mezcal a granel
- `mezcal-process.png` — Imagen del proceso artesanal
- `mezcal-agave.png` — Imagen de campos de agave
- `mezcal-served.png` — Imagen de mezcal servido

---

## Despliegue en Vercel

### Opción 1: Despliegue desde GitHub (Recomendado)

**Paso 1 — Subir el código a GitHub**

```bash
# Inicializar repositorio
cd mezcalfinal
git init
git add .
git commit -m "Catálogo digital Mezcal Espadín"

# Crear repositorio en GitHub y subir
git remote add origin https://github.com/TU-USUARIO/mezcalfinal.git
git branch -M main
git push -u origin main
```

**Paso 2 — Conectar con Vercel**

1. Ir a [vercel.com](https://vercel.com) e iniciar sesión (con GitHub, GitLab o email)
2. Hacer clic en **"Add New..."** → **"Project"**
3. Seleccionar el repositorio `mezcalfinal` de tu cuenta de GitHub
4. Vercel detectará automáticamente que es un proyecto Next.js

**Paso 3 — Configurar el proyecto**

En la pantalla de configuración:
- **Framework Preset**: Next.js (se detecta automáticamente)
- **Root Directory**: `./` (dejar por defecto)
- **Build Command**: `next build` (dejar por defecto)
- **Output Directory**: `.next` (dejar por defecto)
- **Install Command**: `npm install` (o `bun install` si prefieres)

No se necesitan variables de entorno para este proyecto.

**Paso 4 — Desplegar**

1. Hacer clic en **"Deploy"**
2. Esperar 1-2 minutos a que compile
3. ¡Listo! Vercel asignará una URL como: `mezcalfinal.vercel.app`

**Paso 5 — Dominio personalizado (Opcional)**

1. En el dashboard del proyecto en Vercel, ir a **Settings** → **Domains**
2. Agregar tu dominio personalizado (ej: `mezcalespadin.com`)
3. Configurar los DNS en tu proveedor de dominio:
   - Tipo: `CNAME`
   - Nombre: `www` (o `@`)
   - Valor: `cname.vercel-dns.com`
4. Vercel generará automáticamente el certificado SSL

---

### Opción 2: Despliegue con Vercel CLI

```bash
# 1. Instalar Vercel CLI
npm install -g vercel

# 2. Iniciar sesión
vercel login

# 3. Desplegar (desde la raíz del proyecto)
cd mezcalfinal
vercel

# 4. Seguir las instrucciones interactivas:
#    - Set up and deploy? → Yes
#    - Which scope? → Tu cuenta
#    - Link to existing project? → No
#    - Project name? → mezcalfinal
#    - Directory? → ./
#    - Modify settings? → No

# 5. Para desplegar a producción:
vercel --prod
```

---

### Opción 3: Despliegue directo (Drag & Drop)

1. Ir a [vercel.com/new](https://vercel.com/new)
2. Arrastrar la carpeta del proyecto al área de carga
3. Vercel lo desplegará automáticamente

> **Nota**: Esta opción no permite actualizaciones automáticas. Para cambios futuros, usa la Opción 1 o 2.

---

## Actualizaciones Posteriores

Si usaste GitHub (Opción 1), cada vez que hagas `git push` Vercel desplegará automáticamente:

```bash
# Hacer cambios en el código...
git add .
git commit -m "Actualizar productos"
git push
# Vercel desplegará automáticamente en ~1 minuto
```

Si usaste Vercel CLI (Opción 2):

```bash
vercel --prod
```

---

## Estructura del Proyecto

```
├── public/                     # Imágenes estáticas
│   ├── mezcal-bottle.png       # Imagen principal de la botella
│   ├── mezcal-hero.png         # Fondo del hero
│   ├── cremas-set.png          # Imagen de cremas
│   ├── granel.png              # Imagen de granel
│   ├── mezcal-process.png      # Proceso artesanal
│   ├── mezcal-agave.png        # Campos de agave
│   └── mezcal-served.png       # Mezcal servido
├── src/
│   ├── app/
│   │   ├── layout.tsx          # Layout principal (fuentes, metadata)
│   │   ├── page.tsx            # Página principal (catálogo completo)
│   │   ├── globals.css         # Estilos globales (colores, animaciones)
│   │   ├── admin/page.tsx      # Panel de administración
│   │   └── api/                # API routes (productos, auth)
│   │       ├── products/       # CRUD de productos
│   │       └── admin/          # Autenticación admin
│   ├── components/ui/          # Componentes shadcn/ui
│   ├── hooks/                  # Hooks personalizados
│   └── lib/                    # Utilidades y Prisma client
├── prisma/                     # Schema de base de datos + seed
├── next.config.ts              # Configuración de Next.js
├── package.json                # Dependencias
├── tsconfig.json               # Configuración TypeScript
└── tailwind.config.ts          # Configuración Tailwind
```

---

## Personalización

### Cambiar colores

Edita `src/app/globals.css` en la sección `:root`:
```css
--gold: #C9A84C;        /* Color dorado principal */
--gold-light: #E8D48B;  /* Dorado claro */
--gold-dark: #9A7B2E;   /* Dorado oscuro */
--background: #0A0A0A;  /* Fondo negro */
--foreground: #F5F0E1;  /* Texto crema */
```

### Agregar productos

Los productos se gestionan desde el **Panel de Administración**:
1. Ir a `/admin` en tu navegador
2. Iniciar sesión con la contraseña: `espadin2026`
3. Desde ahí puedes agregar, editar, eliminar y activar/desactivar productos

También puedes modificar directamente la base de datos editando `prisma/seed.ts` y ejecutando:
```bash
npx tsx prisma/seed.ts
```

### Cambiar imágenes del producto

Reemplaza los archivos en `public/` manteniendo el mismo nombre, o cambia las rutas en los arreglos de productos.

---

## Soporte

Desarrollo web y catálogo digital por [synkdata.online](https://synkdata.online)
