# 📝 GUÍA DE EDICIÓN - EL BAJÓN DE LA CAMI

Esta guía te ayudará a hacer cambios comunes en tu sitio web sin necesidad de conocimientos técnicos avanzados.

---

## 🖼️ CARRUSEL DE IMÁGENES (Banner Principal)

### ¿Dónde editar?
📁 Archivo: `index.html` → Líneas **90-91**

### ¿Qué puedo cambiar?

#### 1. **Agregar más imágenes al carrusel**
```javascript
// Busca esta línea:
slides: ['assets/Whisk_41a39bb05cf4612859d41834b9e9f725dr.jpeg']

// Agrega más imágenes separadas por comas:
slides: [
    'assets/imagen1.jpeg', 
    'assets/imagen2.png', 
    'assets/imagen3.jpeg'
]
```

#### 2. **Cambiar velocidad de rotación**
```javascript
// Busca esta línea (el 4000 son 4 segundos):
x-init="setInterval(() => { currentSlide = (currentSlide + 1) % slides.length }, 4000)"

// Cambia 4000 por otro número:
// 3000 = 3 segundos
// 5000 = 5 segundos
// 8000 = 8 segundos
```

---

## 📱 INFORMACIÓN DE CONTACTO

### WhatsApp
📍 **Hay 3 lugares donde aparece el WhatsApp:**

1. **Header (Barra superior)** - Línea **61**
2. **Sección Ubicación** - Línea **226**
3. **Script de envío de pedidos** - Archivo `js/app.js`

```html
<!-- Formato correcto -->
<a href="https://wa.me/56920833163">
          ↑
    Código país + número (sin espacios ni símbolos)
```

### Dirección
📍 **Ubicación:** Líneas **214-216**
```html
<h4>Dirección</h4>
<p>Gral. Urrutia 343</p>
<p>San Bernardo, RM</p>
```

### Horario
📍 **Ubicación:** Líneas **237-239**
```html
<h4>Horario</h4>
<p>Martes a Domingo</p>
<p>19:00 - 02:00 hrs</p>
```

---

## 🍔 CATÁLOGO DE PRODUCTOS

### Cambiar cantidad de productos mostrados
📍 **Ubicación:** Línea **160**

```javascript
// Actualmente muestra 8 productos:
productos.slice(0, 8)

// Para mostrar 12 productos:
productos.slice(0, 12)

// Para mostrar 6 productos:
productos.slice(0, 6)
```

### Cambiar productos y precios
📁 **Archivo:** `js/data.js`

Este archivo contiene TODOS los productos, categorías y precios.

```javascript
menu: {
    hamburguesas: [
        {
            id: 1,
            nombre: "Hamburguesa Clásica",
            desc: "Carne, lechuga, tomate",
            precio: 5000
        },
        // Agrega más productos aquí...
    ]
}
```

### Cambiar columnas de la grilla
📍 **Ubicación:** Línea **152**

```html
<!-- Actual: 2 columnas (móvil), 3 (tablet), 4 (escritorio) -->
<div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

<!-- Para 3 columnas en móvil: -->
<div class="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
```

---

## 📝 TEXTOS PRINCIPALES

### Slogan del Banner
📍 **Ubicación:** Líneas **109-114**
```html
<h2>BAJONEA</h2>
<h2>EN TU <span>CASA</span></h2>
```

### Título del Catálogo
📍 **Ubicación:** Línea **147**
```html
<h2>MÁS PODER</h2>
<p>Descubre nuestro arsenal completo</p>
```

### Botones
- **Botón Hero:** Línea **120** → "ORDENAR AHORA"
- **Botón Catálogo:** Línea **191** → "Ver Menú Completo"

---

## 🗺️ MAPA DE GOOGLE

### ¿Cómo cambiar el mapa?

1. Ve a [Google Maps](https://www.google.com/maps)
2. Busca tu dirección
3. Clic en **"Compartir"** → **"Insertar un mapa"**
4. Copia el código que te da
5. Pega SOLO la URL (lo que está dentro de `src="..."`) en la línea **247**

📍 **Ubicación actual:** Línea **247**
```html
<iframe src="AQUÍ_VA_TU_URL_DE_GOOGLE_MAPS"...>
```

---

## 🎨 LOGO Y MARCA

### Logo del Header
📍 **Ubicación:** Línea **47**
```html
<img src="assets/Logo bajon de la cami.png" alt="Logo">
```

**Pasos para cambiar:**
1. Guarda tu nuevo logo en la carpeta `assets/`
2. Cambia el nombre del archivo en el código

---

## 🖌️ COLORES Y ESTILOS

📁 **Archivo:** `css/styles.css` → Líneas **7-16**

```css
:root {
    --color-neon-cyan: #00e5ff;    /* Color azul neón */
    --color-neon-pink: #d946ef;    /* Color rosa/morado */
    --color-bg-deep: #050b14;      /* Fondo oscuro principal */
}
```

---

## ⚙️ ARCHIVOS IMPORTANTES

| Archivo | Para qué sirve |
|---------|---------------|
| `index.html` | Estructura de la página (textos, imágenes, enlaces) |
| `css/styles.css` | Colores, animaciones, diseño visual |
| `js/data.js` | Productos, categorías, precios |
| `js/app.js` | Funcionalidad del carrito, WhatsApp, etc. |
| `assets/` | Carpeta con todas las imágenes |

---

## 🚀 CONSEJOS IMPORTANTES

### ✅ Antes de editar:
1. **Haz una copia de seguridad** del archivo que vas a editar
2. **Prueba en un solo lugar primero** antes de hacer cambios grandes
3. **Guarda con frecuencia** (Ctrl + S)

### ⚠️ Errores comunes:
- **No borres las comillas** `" "` de los textos
- **Respeta las comas** `,` entre elementos
- **No borres los corchetes** `[ ]` ni llaves `{ }`
- **Las rutas de imágenes** distinguen entre mayúsculas y minúsculas

### 🔍 ¿Algo salió mal?
Si algo no funciona:
1. Revisa que no hayas borrado comillas, comas o llaves
2. Presiona F12 en el navegador → pestaña "Console" para ver errores
3. Restaura desde tu copia de seguridad

---

## 📞 SOPORTE

**Desarrollador:** Felipe Droguett O.

¿Necesitas ayuda con cambios más complejos? Consulta con tu desarrollador.

---

**Última actualización:** Febrero 2026
