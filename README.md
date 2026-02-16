# Progreso del Año – Frontend

Aplicación frontend que consume la **Year Progress API** y muestra el progreso del año en tiempo real con visualizaciones y estadísticas.

## Características principales

- **Barra de progreso** animada con gradiente según el porcentaje del año
- **Gráfico circular (donut)** del progreso con animación
- **Estadísticas**: días transcurridos, días restantes, fecha actual formateada, año destacado
- **Mensajes motivacionales** según el avance del año (0–25%, 26–50%, etc.)
- **Próximos hitos**: fin de trimestre, mitad de año, fin de año, próximo mes
- **Modo oscuro/claro** con toggle y persistencia en `localStorage`
- **Actualización automática** cada minuto (pausada cuando la pestaña está inactiva)
- **Compartir**: copiar estadísticas al portapapeles o usar Web Share API en móvil
- **Diseño responsive** (mobile-first) y manejo de estados: loading, error, sin conexión

## Tecnologías utilizadas

- **React 18** + **Vite**
- **TailwindCSS** (estilos y temas)
- **Framer Motion** (animaciones)
- **React Icons**
- **Fetch API** (servicio con timeout, retry y manejo de errores)

## Instalación local

```bash
git clone <repo>
cd year-progress-font
npm install
npm run dev
```

Abre [http://localhost:5173](http://localhost:5173).

## Configuración

### Variables de entorno

Copia `.env.example` a `.env` y ajusta si es necesario:

```env
VITE_API_BASE_URL=https://year-progress-api-production.up.railway.app
VITE_REFRESH_INTERVAL=60000
```

- `VITE_API_BASE_URL`: URL base de la API.
- `VITE_REFRESH_INTERVAL`: intervalo de auto-actualización en milisegundos (por defecto 60000).

### Personalización de tema

Colores y temas se definen en `src/styles/index.css` (variables CSS `--primary`, `--secondary`, `--background`, etc.) para modo claro y oscuro.

## API utilizada

- **Base URL**: [https://year-progress-api-production.up.railway.app](https://year-progress-api-production.up.railway.app)
- **Endpoint**: `GET /api/year-progress`
- **Documentación**: [Swagger /api-docs/](https://year-progress-api-production.up.railway.app/api-docs/)

Ejemplo de respuesta:

```json
{
  "percentage": 10.41,
  "elapsedDays": 38,
  "remainingDays": 327,
  "currentDate": "2025-02-07T00:00:00.000Z",
  "year": 2025
}
```

## Scripts NPM

| Comando           | Descripción            |
| ----------------- | ---------------------- |
| `npm run dev`     | Servidor de desarrollo |
| `npm run build`   | Build de producción    |
| `npm run preview` | Vista previa del build |
| `npm run lint`    | Linter                 |
| `npm run format`  | Formateo con Prettier  |

## Deploy

### Vercel (recomendado)

1. Conecta el repositorio en [Vercel](https://vercel.com).
2. Configura las variables de entorno si usas `.env`.
3. Build: `npm run build`, directorio de salida: `dist`.
4. Deploy automático en cada push.

### Netlify

- Build command: `npm run build`
- Publish directory: `dist`
- Añade variables de entorno si es necesario.

### GitHub Pages

En `vite.config.js` define `base: '/nombre-repo/'`. Luego:

```bash
npm run build
# Sube la carpeta dist a la rama gh-pages o usa gh-pages -d dist
```

## Estructura del proyecto

```
src/
├── components/
│   ├── ProgressBar.jsx
│   ├── StatsCard.jsx
│   ├── CircularProgress.jsx
│   ├── ThemeToggle.jsx
│   ├── ShareButton.jsx
│   ├── LoadingState.jsx
│   ├── ErrorState.jsx
│   └── Milestones.jsx
├── services/
│   └── api.js
├── hooks/
│   └── useYearProgress.js
├── utils/
│   ├── dateFormatter.js
│   ├── motivationalMessages.js
│   └── relativeTime.js
├── styles/
│   └── index.css
├── App.jsx
└── main.jsx
```

## Capturas de pantalla

_(Incluir aquí capturas de vista desktop, móvil y modo oscuro/claro después del primer deploy.)_

## Roadmap / mejoras futuras

- [ ] Modo de comparación con años anteriores
- [ ] Compartir imagen personalizada en redes sociales
- [ ] Notificaciones push para hitos
- [ ] Comparación entre zonas horarias
- [ ] Widget embebible para otros sitios
- [ ] PWA (instalable y offline básico)

## Licencia y créditos

- **API**: [Year Progress API](https://year-progress-api-production.up.railway.app/api-docs/)
- Proyecto de frontend para visualización del progreso del año.
- Made by Henrryrocket 2026
