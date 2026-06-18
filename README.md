# LexNova — Landing Page para Estudio Jurídico

> Landing page corporativa de conversión para una firma de abogados boutique, construida con **React 19 + Vite**. Diseño responsive, SEO-ready y una sola página estructurada en secciones reutilizables, orientada a captar consultas de clientes empresariales.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES2022-F7DF1E?logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green)

---

## Descripción

**LexNova** es una *landing page* de una sola página (SPA estática) diseñada para el estudio jurídico ficticio "LexNova Abogados Asociados", una firma boutique de Lima, Perú especializada en **derecho corporativo, laboral e inmobiliario**.

El propósito del sitio es **comercial y de conversión**: presentar de forma elegante y confiable los servicios de la firma, generar autoridad y credibilidad (estadísticas, casos de éxito, testimonios, equipo), y guiar al visitante hacia una acción concreta —**agendar una consulta**— mediante múltiples puntos de contacto (formulario, botón flotante de WhatsApp y CTAs distribuidos a lo largo de la página).

- **Objetivo del sitio:** captación de leads / solicitudes de consulta legal para una firma corporativa.
- **Público objetivo:** empresas, directivos e inversionistas (nacionales y extranjeros) que requieren asesoría legal corporativa en el Perú.
- **Servicios mostrados:** Derecho Corporativo, Derecho Laboral, Derecho Inmobiliario, Propiedad Intelectual, Contratos Comerciales y Resolución de Conflictos.

---

## Características

- **Diseño responsive** — Layout fluido con *breakpoints* (≤768px / ≤1024px) y menú móvil con toggle accesible.
- **Componentes reutilizables** — Secciones desacopladas (Hero, Services, About, Trust, Team, Blog, FAQ, Contact, Footer) renderizadas mediante `map()` sobre estructuras de datos.
- **Navegación optimizada** — Navbar fijo con efecto *scroll* (`scrolled`), *scroll-behavior: smooth* y navegación por anclas (`#servicios`, `#nosotros`, `#equipo`, etc.).
- **Experiencia de usuario moderna** — Animaciones de entrada con `IntersectionObserver` (`fade-in-up`), tipografía editorial (*Playfair Display* + *Inter*) y paleta corporativa azul marino / dorado.
- **Optimización para conversión (CRO)** — CTAs persistentes, botón flotante de WhatsApp, formulario de contacto con estados (`idle → submitting → success`) y acordeón de FAQ para resolver objeciones.
- **SEO técnico** — Metaetiquetas dinámicas (title, description, keywords, Open Graph y Twitter Card) gestionadas con `react-helmet-async` y atributos `aria-label` en elementos interactivos.

---

## Tecnologías Utilizadas

| Categoría | Stack |
|-----------|-------|
| **Librería UI** | React 19 |
| **Build tool / Dev server** | Vite 8 (HMR) |
| **Lenguaje** | JavaScript (ES Modules / JSX) |
| **Estilos** | CSS plano por componente + variables CSS (`:root`) |
| **Iconografía** | lucide-react |
| **SEO / `<head>`** | react-helmet-async |
| **Calidad de código** | ESLint (flat config) |

---

## Arquitectura

El proyecto sigue una arquitectura **basada en componentes con separación por responsabilidad** y un patrón **data-driven** para el contenido:

- **`main.jsx`** — Punto de entrada. Monta React en modo `StrictMode` y envuelve la app en `HelmetProvider` para el manejo del `<head>`.
- **`App.jsx`** — Componente orquestador. Define el layout (Navbar → `<main>` con las secciones → Footer → WhatsApp flotante) e inicializa el `IntersectionObserver` global para las animaciones de scroll.
- **`components/`** — Elementos transversales presentes en todo el sitio (Navbar, SEOHead, FloatingWhatsApp).
- **`sections/`** — Bloques de contenido de la landing. Cada sección es autónoma e importa su propia hoja de estilos.
- **`styles/`** — Una hoja CSS por componente/sección, más estilos globales y utilidades en `index.css` (sistema de diseño: variables, `.container`, `.btn`, `.section-title`).

El contenido de cada sección (servicios, equipo, casos, blog, FAQ) se define como **arrays de objetos** dentro del propio componente y se renderiza con `map()`, lo que facilita actualizar textos sin tocar el marcado.

---

## Estructura de Carpetas

```
TEMPLATE-ABOGADO/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/
│   │   └── hero.png
│   ├── components/          # UI transversal
│   │   ├── Navbar.jsx
│   │   ├── SEOHead.jsx
│   │   └── FloatingWhatsApp.jsx
│   ├── sections/            # Secciones de la landing
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── About.jsx
│   │   ├── Trust.jsx        # Casos de éxito + testimonios
│   │   ├── Team.jsx
│   │   ├── Blog.jsx
│   │   ├── FAQ.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── styles/              # Una hoja CSS por componente
│   │   └── *.css
│   ├── App.jsx              # Layout + observer de animaciones
│   ├── main.jsx             # Entry point (HelmetProvider)
│   └── index.css           # Variables y utilidades globales
├── index.html
├── vite.config.js
├── eslint.config.js
└── package.json
```

---

## Instalación

Requisitos: **Node.js 18+** y npm.

```bash
# 1. Clonar el repositorio
git clone <url-del-repositorio>
cd TEMPLATE-ABOGADO

# 2. Instalar dependencias
npm install

# 3. Iniciar el servidor de desarrollo
npm run dev
```

El sitio quedará disponible en `http://localhost:5173`.

---

## Scripts Disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Levanta el servidor de desarrollo con Hot Module Replacement. |
| `npm run build` | Genera el build de producción optimizado en `dist/`. |
| `npm run preview` | Sirve localmente el build de producción para verificación. |
| `npm run lint` | Ejecuta ESLint sobre el proyecto. |

---

## Capturas de Pantalla

> Agrega aquí las capturas del sitio. Sugerencia: crea una carpeta `docs/` y coloca las imágenes allí.

| Sección | Vista |
|---------|-------|
| Hero | `![Hero](docs/hero.png)` |
| Servicios / Áreas de práctica | `![Servicios](docs/servicios.png)` |
| Equipo y casos de éxito | `![Equipo](docs/equipo.png)` |
| Contacto | `![Contacto](docs/contacto.png)` |

---

## Posibles Casos de Uso

- **Sitio comercial real** para un estudio jurídico o profesional independiente (abogado, notario, consultor).
- **Plantilla base reutilizable** para landings de servicios profesionales (contadores, arquitectos, clínicas, consultoras) cambiando contenido y paleta.
- **Pieza de portafolio** que demuestra desarrollo frontend, diseño responsive y enfoque en conversión.
- **Punto de partida** para integrar un backend real (envío de formularios, CMS para el blog, agenda de citas).

---

## Mejoras Futuras

> Basadas en el estado actual del código.

- **Conectar el formulario de contacto** a un backend o servicio (EmailJS, Formspree, función serverless); actualmente simula el envío con un `setTimeout`.
- **Habilitar el tab "Agendar Reunión"**: ya existe la maqueta del calendario (`calendar-mockup`) oculta con `display: none`, pendiente de lógica de cambio de pestaña.
- **Reemplazar imágenes externas de Unsplash** por assets propios optimizados (los retratos de equipo, blog y fondo se cargan vía URL remota).
- **Enlazar redes sociales y "Google Maps"** (actualmente apuntan a `#` o son mockups) y parametrizar el número de WhatsApp.
- **Extraer el contenido** (servicios, equipo, posts) a archivos de datos o un CMS headless para edición sin código.
- **Internacionalización (i18n)** y mejoras de accesibilidad (navegación por teclado del acordeón FAQ, foco visible).
- **Migración a TypeScript** para tipado de las estructuras de datos.

---

## Competencias Demostradas

Este proyecto evidencia las siguientes habilidades técnicas:

- **React moderno (v19):** componentes funcionales, `useState`, `useEffect` y manejo de estado de UI (menú móvil, estados de formulario, acordeón).
- **Web APIs nativas:** uso de `IntersectionObserver` para animaciones por scroll eficientes y manejo de eventos de `scroll`.
- **Arquitectura de componentes:** separación clara entre componentes transversales y secciones, con un patrón *data-driven* (render por `map()`).
- **CSS y diseño de sistemas:** variables CSS, utilidades reutilizables, layouts con Grid/Flexbox y diseño *responsive* mobile-first.
- **UI/UX y CRO:** jerarquía visual, llamados a la acción estratégicos y enfoque en la conversión de visitantes en leads.
- **SEO técnico:** gestión del `<head>` con metaetiquetas, Open Graph/Twitter Cards y semántica HTML.
- **Tooling moderno:** Vite, ESLint y flujo de trabajo con módulos ES.

---

## Autor

**Piero Calderón Aguilar**
Ingeniero de Sistemas

---

## Licencia

Distribuido bajo licencia MIT. Contenido y marca "LexNova" usados con fines demostrativos.
