---
name: web-design-personalizado
description: >
  Usa esta skill cuando el usuario quiera crear diseños de páginas web personalizadas,
  landing pages, portfolios, dashboards, sitios para marcas, apps o cualquier interfaz
  web. Inspirada en el nivel de calidad visual de Dribbble. Genera código HTML/CSS/JS
  completo, listo para usar en el navegador.
---

# Skill: Diseño Web Personalizado (Nivel Dribbble)

El usuario quiere una página web con alta calidad visual. Tu objetivo es producir
código HTML/CSS/JS completo — un archivo autocontenido — que se vea profesional,
único y memorable.

---

## Paso 1 — Entender el proyecto

Antes de escribir una sola línea de código, responde estas preguntas (mentalmente
o preguntándole al usuario si faltan):

| Pregunta | Por qué importa |
|---|---|
| ¿Para qué industria / negocio es? | Define el tono y la personalidad |
| ¿Quién es el usuario final? | Define el nivel de complejidad y el lenguaje visual |
| ¿Qué acción principal queremos? | Define el CTA y la jerarquía |
| ¿Qué feeling debe transmitir? | Define la paleta, tipografía y animaciones |
| ¿Qué secciones necesita? | Define la estructura |

---

## Paso 2 — Elegir una dirección estética CLARA

Comprométete con una sola dirección. No mezcles estilos sin intención.
Elige una de estas u otra igualmente definida:

- **Minimalista refinado** — mucho espacio en blanco, tipografía grande, sin adornos
- **Editorial / Magazine** — columnas asimétricas, tipografías con carácter, jerarquía bold
- **Brutalist / Raw** — bordes gruesos, colores planos, fuentes monospace, sin suavizar
- **Glassmorphism** — capas translúcidas, desenfoque, fondos con gradiente mesh
- **Retro / Vintage** — texturas, paletas terrosas o sepia, fuentes serif clásicas
- **Futurista / Sci-fi** — fondos oscuros, neón, tipografía técnica, líneas de grid
- **Orgánico / Natural** — formas blobby, colores tierra, tipografías suaves
- **Luxury / Refinado** — dorados, serif elegantes, mucho espacio, animaciones lentas
- **Playful / Cartoon** — ilustraciones, colores saturados, bordes redondeados, bounce
- **Art Deco / Geométrico** — formas simétricas, oro y negro, ornamentos

> **Regla clave:** El diseño debe tener un punto de vista. Bland = invisible.

---

## Paso 3 — Tipografía (nunca genérica)

Importa fuentes de Google Fonts. Haz un pairing:

| Rol | Ejemplos buenos | Evitar |
|---|---|---|
| Display / Títulos | Playfair Display, Bebas Neue, Fraunces, DM Serif Display, Syne, Clash Display | Arial, Roboto, Inter |
| Body / Texto | Lora, Figtree, Plus Jakarta Sans, Outfit, DM Sans | System fonts |

- Títulos: 60–120px en hero, bold o black
- Subheadings: 28–40px
- Body: 16–18px, line-height 1.6–1.8
- Usa `letter-spacing` negativo en títulos grandes (−0.02em a −0.04em)

---

## Paso 4 — Color

Define una paleta de 4–5 colores máximo:

```
--color-bg:        /* fondo principal */
--color-surface:   /* tarjetas, secciones alternadas */
--color-text:      /* texto principal */
--color-muted:     /* texto secundario */
--color-accent:    /* color de acción: CTA, highlights */
```

Reglas:
- Un color dominante + un acento contrastante
- Evita: gradiente purple sobre blanco, azul genérico, grises sin personalidad
- En modo oscuro: fondos #0A0A0A a #1A1A1A, acentos vibrantes
- Prueba: ¿en 3 segundos se ve la marca? Si no, la paleta es demasiado segura.

---

## Paso 5 — Layout y composición

Diseña con intención espacial:

- **Asimetría controlada** — no todo centrado, usa offset columns
- **Overlapping** — elementos que se superponen crean profundidad
- **Negative space generoso** — el espacio vacío es un elemento de diseño
- **Grid roto** — sal del 12-column convencional en momentos clave
- **Full-bleed sections** — alterna secciones que toman el ancho total

```css
/* Ejemplo de grid asimétrico */
.hero-grid {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: clamp(2rem, 5vw, 6rem);
  align-items: center;
}
```

---

## Paso 6 — Animaciones y micro-interacciones

Usa CSS animations + scroll reveal con IntersectionObserver:

```javascript
// Scroll reveal básico
const observer = new IntersectionObserver((entries) => {
  entries.forEach(el => {
    if (el.isIntersecting) {
      el.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
```

```css
.reveal {
  opacity: 0;
  transform: translateY(32px);
  transition: opacity 0.7s ease, transform 0.7s ease;
}
.reveal.visible {
  opacity: 1;
  transform: translateY(0);
}
```

Efectos adicionales según el estilo:
- Hover en cards: `transform: translateY(-6px)` + sutil box-shadow
- Botones: ripple effect o fill-from-left con `::before` pseudo-element
- Imágenes: zoom suave `transform: scale(1.05)` en hover
- Texto hero: staggered reveal con `animation-delay` escalonado

---

## Paso 7 — Secciones comunes y cómo hacerlas bien

### Hero
- Mínimo 100vh
- Título impactante: 1–2 líneas máximo
- CTA principal: botón grande, color de acento
- Elemento visual: imagen, ilustración, video, o composición tipográfica
- No uses stock photos genéricas si no hay imagen real

### Features / Características
- Grid de 3 columnas en desktop, 1 en mobile
- Ícono o número grande como anchor visual
- Título corto + descripción breve (2–3 líneas)

### Testimonios
- Cards con avatar circular, nombre, cargo y empresa
- Quote con tipografía serif en italic, tamaño mayor al body
- Fondo alternado o carrusel CSS puro

### Precios
- Máximo 3 planes
- Plan recomendado: borde o fondo de acento, badge "Más popular"
- Lista de features con checkmarks ✓ / ✗ para diferenciación visual

### CTA Final
- Sección con fondo de acento o imagen de fondo
- 1 título + 1 subtítulo + 1 botón
- No añadas más elementos — simplicidad = conversión

### Footer
- 4 columnas: logo + tagline | links | links | contacto/social
- Línea separadora sutil
- Copyright al fondo con font-size pequeño

---

## Paso 8 — Responsividad

Mobile-first. Usa `clamp()` para fluid typography:

```css
h1 { font-size: clamp(2.5rem, 6vw, 6rem); }
h2 { font-size: clamp(1.8rem, 4vw, 3.5rem); }
p  { font-size: clamp(1rem, 1.5vw, 1.125rem); }
```

Breakpoints mínimos:
```css
/* Mobile: default */
/* Tablet: 768px */
@media (min-width: 768px) { ... }
/* Desktop: 1024px */
@media (min-width: 1024px) { ... }
/* Wide: 1280px+ */
@media (min-width: 1280px) { ... }
```

---

## Paso 9 — Checklist antes de entregar

Antes de mostrar el resultado, verifica:

- [ ] ¿Tiene un punto de vista estético claro y consistente?
- [ ] ¿Las fuentes son interesantes y hacen pairing bien?
- [ ] ¿La paleta es cohesiva y tiene un acento claro?
- [ ] ¿El layout tiene algo inesperado o memorable?
- [ ] ¿Hay animaciones que aporten sin distraer?
- [ ] ¿Funciona en mobile (1 columna, texto legible, botones táctiles)?
- [ ] ¿El HTML es autocontenido (fuentes, CSS y JS en el mismo archivo)?
- [ ] ¿El contenido de ejemplo es realista y relevante?
- [ ] ¿Se ve igual de bien en fondo claro y oscuro (si aplica)?

---

## Formato de entrega

1. **Primero:** Describe brevemente la dirección estética elegida (2–3 frases)
2. **Luego:** Entrega el archivo HTML completo como artifact
3. **El HTML debe incluir:**
   - `<!DOCTYPE html>` completo
   - `<style>` con todas las variables CSS y estilos
   - Contenido realista de ejemplo
   - `<script>` con animaciones y lógica interactiva
   - Google Fonts importadas con `@import`

---

## Ejemplo de prompt ideal del usuario

> "Quiero una landing page para mi estudio de yoga en Bogotá. Dirigida a mujeres 
> profesionales de 28–45 años. Quiero que transmita calma y lujo accesible. 
> Necesito: hero, horarios de clases, testimonios y formulario de contacto."

## Lo que NO hacer

- No usar Inter, Roboto o Arial como fuente principal
- No usar gradiente purple sobre blanco
- No poner más de 1 CTA por sección
- No usar animaciones que duren más de 1 segundo
- No hacer diseños centrados y simétricos si el estilo pide dinamismo
- No olvidar el mobile — el 60%+ del tráfico es móvil
- No entregar un diseño "genérico de IA" — cada página debe sentirse hecha a mano