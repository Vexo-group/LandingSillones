# 🛋️ Vexo Studio — Landing de sillones

Es la landing de una marca de sillones de diseño. Muestra los modelos destacados con precio y materiales, las colecciones, y una sección para ver los sillones en distintos ambientes y colores. Tiene muchas animaciones suaves y efecto parallax al hacer scroll.

👉 **Mirala acá:** https://landing-sillones.vercel.app

## Capturas

| Inicio | Destacados |
|---|---|
| ![Inicio](docs/capturas/inicio.png) | ![Sillones destacados](docs/capturas/destacados.png) |
| **Colecciones** | **Ambientes y colores** |
| ![Colecciones](docs/capturas/colecciones.png) | ![Ambientes](docs/capturas/materiales.png) |

## ¿Qué tiene?

- **Portada** con el título animado letra por letra, foto con parallax y los beneficios (envío gratis, cuotas fijas, garantía).
- **Colección destacada**: tarjetas con foto, materiales, precio y etiquetas de *New* o *Limited*. Cada una abre una vista rápida con más detalle.
- **Colecciones** en una tira horizontal que se arrastra con el mouse o el dedo.
- **Ambientes**: el mismo sillón en tres estilos (Pistachio, Lunar y Martian) para cambiar entre uno y otro.
- **Newsletter** y footer con links y redes.

Es una landing de muestra: no tiene carrito ni base de datos, los productos están en el código.

## ¿Con qué está hecho?

- **Next.js + React**, con **Tailwind** y componentes de **shadcn/ui**
- **Framer Motion** para las animaciones
- Deploy en **Vercel**

## Correrla en tu compu

```bash
npm install
npm run dev
```

Y abrís http://localhost:3000.
