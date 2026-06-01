# 🤘 El Rito - Rock Store

Tienda online para **El Rito Rock** — Rafaela, Santa Fe.

## ✅ Cómo subir a Vercel (5 minutos)

### Opción A: Sin código (más fácil)

1. Creá una cuenta en [github.com](https://github.com)
2. Creá un repo nuevo llamado `el-rito-rock`
3. Subí todos estos archivos al repo
4. Entrá a [vercel.com/new](https://vercel.com/new)
5. Conectá tu GitHub → elegí el repo → click **Deploy**
6. ¡Listo! Tenés la tienda en `el-rito-rock.vercel.app`

### Opción B: Con terminal

```bash
# Instalar dependencias
npm install

# Probar en local
npm run dev
# → Abre http://localhost:5173

# Deployar directo a Vercel
npx vercel --prod
```

## 🎛 Configuración del Admin

1. Abrí la tienda
2. Clic en **⚙ Admin** (arriba a la derecha)
3. Pegá tu link de Mercado Pago
4. El número de WhatsApp ya está cargado: +54 9 3492 61-3814

## 📦 Estructura

```
el-rito-rock/
├── src/
│   ├── components/
│   │   ├── Header.jsx     ← Logo + navegación
│   │   ├── ProductCard.jsx ← Tarjeta de producto
│   │   ├── Cart.jsx       ← Panel carrito
│   │   └── Admin.jsx      ← Panel administrador
│   ├── useStore.js        ← Estado global + localStorage
│   ├── App.jsx            ← Componente principal
│   ├── main.jsx           ← Entry point
│   └── index.css          ← Estilos globales
├── index.html
├── package.json
└── vite.config.js
```

## 💡 Agregar fotos a los productos

En el panel Admin, en el campo **URL de Foto**, podés pegar:
- Links de Instagram (foto directa)
- Links de Google Drive (compartido como público)
- Links de Imgur (`https://i.imgur.com/XXXXX.jpg`)

## 💰 Descuentos automáticos

| Producto | 1 unidad | 2 unidades |
|----------|----------|------------|
| Remera   | $22.000  | $40.000    |
| Buzo     | $35.000  | $60.000    |

El sistema calcula automáticamente el descuento cuando el cliente suma 2 o más unidades del mismo producto.
