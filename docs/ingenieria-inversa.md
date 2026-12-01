# Ingeniería inversa · PetDesk

> Historia H1.1. Estudia el sitio con las DevTools del navegador (F12) y documenta al menos
> 10 hallazgos con capturas. Guarda las capturas en `docs/img/`.
>
> Reglas: se recrea la experiencia, no la marca. No descargues sus archivos; no recrees
> pantallas de inicio de sesión ni de pago.

## 1. Estructura (pestaña Elements)

- **¿Qué etiquetas semánticas usa (`header`, `nav`, `main`, `article`…)? ¿Cuáles faltan?**
  - **Usa:** `<!DOCTYPE html>`, `<html lang="en">`, `<head>` con metadatos Open Graph (`og:url`) y generador Framer (`Framer 43cb584`), `<nav>` para la barra de navegación superior, `<div id="main" data-framer-hydrate-v2="...">` como contenedor principal hidratado y encabezados `<h1>`.
  - **Faltan / uso limitado:** Abusa de contenedores `<div>` anidados generados automáticamente por Framer en lugar de etiquetas semánticas estructurales como `<header>`, `<main>` nativo, `<article>` o `<aside>` para separar bloques de contenido.
- **¿Cómo está organizado el layout (Flexbox, Grid)?**
  - Está organizado principalmente mediante **Flexbox** (`display: flex` en la barra superior `div.framer-77ob5w` y contenedores internos) controlado por variables CSS personalizadas (`--border-color`, `--framer-text-color`) y *breakpoints* responsivos explícitos (`1200px` escritorio, `810px–1199.98px` tableta y `809.98px` móvil).

## 2. Sistema de diseño (pestaña Elements → Computed)

| Elemento | Valor |
| --- | --- |
| Color principal | `rgb(88, 32, 186)` (`#5820BA`, morado corporativo) y `rgb(28, 12, 57)` (`#1C0C39`, texto oscuro) |
| Color de fondo | `rgb(255, 255, 255)` (`#FFFFFF`, blanco) |
| Tipografía de títulos | `"Host Grotesk"` (`font-weight: 700`) |
| Tipografía de texto | `"Host Grotesk"` / sans-serif del sistema |
| Tamaño base del texto | `16px` (`42px` en el encabezado principal `h1`) |
| Espaciado típico | Distribución flexible con `display: flex` y variables CSS personalizadas |
| Radio de bordes | Botones tipo píldora y tarjetas con esquinas redondeadas |

## 3. Red (pestaña Network → Fetch/XHR)

- **¿Qué peticiones hace al cargar? ¿A qué URL?**
  - Al cargar ejecuta **251 solicitudes** totales (`17,5 MB` en recursos, `123 kB` transferidos desde caché, tiempo de carga `4,50 s`), destacando peticiones `Fetch/XHR` y `ping` hacia `https://petdesk.com/` (precarga de rutas como `contact-us`, `book-a-demo`), HubSpot (`json?portalId=20193302`, `combinedConfigs`, `conversations`) y analítica (`collect?v=2` de Google Analytics).
- **¿Qué formato tienen los datos (JSON)? Pega un ejemplo resumido.**
  - Las configuraciones de chat y seguimiento llegan en **JSON**, por ejemplo en `json?portalId=20193302`:

```json
{
  "pixels": {
    "FACEBOOK": [
      {
        "pixelId": "333021347937832",
        "limitedDataUseEnabled": false,
        "pixelInitializer": "333021347937832"
      }
    ]
  },
  "enhancedConversionEventSettings": {}
}
```

- ¿Qué pasa en la red cuando filtras o buscas?
Al interactuar con controles o navegar entre vistas precargadas no se recarga el documento completo (comportamiento SPA hidratado por Framer), sino que se disparan peticiones asíncronas (Fetch/XHR y ping) de telemetría y carga diferida de módulos .mjs.
## 4. Estado (pestaña Application)

- ¿Qué guarda en la URL (parámetros)?
Mantiene la URL limpia (https://petdesk.com) sin parámetros de consulta (?) ni hashes para estado de interfaz o preferencias del usuario.

- ¿Qué guarda en cookies y localStorage?
- Cookies: Almacena 5 cookies clave bajo .petdesk.com y .hubspot.com: __cf_bm (protección anti-bots de Cloudflare con HttpOnly y Secure), __hssrc (sesión) y las cookies persistentes __hstc, hubspotutk y messagesUtk (SameSite=Lax).
- localStorage: Guarda la clave framerCookiesConsentMode con el objeto JSON {"analytics":false,"marketing":false,"necessary":true,...} para recordar la configuración del banner de cookies.

## 5. Rendimiento y accesibilidad (pestaña Lighthouse)

Medición comparativa ejecutada en Chrome DevTools Lighthouse (modo Ordenador, `1280 × 800`):

| Métrica | Sitio original (PetDesk) | Mi versión (VetCare) | Variación |
| --- | :---: | :---: | :---: |
| **Rendimiento** | 58 / 100 | **100 / 100** | +42 pts |
| **Accesibilidad** | 85 / 100 | **94 / 100** | +9 pts |
| **Buenas prácticas** | 96 / 100 | **96 / 100** | 0 pts |
| **SEO** | 92 / 100 | **100 / 100** | +8 pts |

| Evidencia Antes (PetDesk) | Evidencia Después (VetCare) |
| :---: | :---: |
| ![Lighthouse PetDesk Antes](img/lighthouse-petdesk-antes.png) | ![Lighthouse VetCare Después](img/lighthouse-vetcare-despues.png) |

## 6. Hallazgos

| # | Hallazgo | Captura |
| --- | --- | --- |
| 1 | **Stack tecnológico y metadatos en `<head>`:** Uso de Framer (`Framer 43cb584`), `UTF-8`, `viewport` responsivo y etiquetas Open Graph (`og:url`). | ![Hallazgo 1](<img/hallazgo 1.png>) |
| 2 | **Hidratación del DOM y breakpoints:** Contenedor `<div id="main" data-framer-hydrate-v2>` de `1097 × 9966.77 px` con puntos de quiebre en `1200px`, `810px` y `809.98px`. | ![Hallazgo 2](<img/Hallazgo 2.png>) |
| 3 | **Layout Flexbox en barra superior:** Contenedores `<nav>` y `div.framer-77ob5w` (`1034 × 22 px`) organizados con `display: flex` y variables CSS. | ![Hallazgo 3](img/Hallazgo-3.png) |
| 4 | **Tipografía computada y jerarquía de color:** Encabezado `h1` renderizado con `"Host Grotesk"` a `42px`, peso `700` y contraste entre `#1C0C39` y `#5820BA`. | ![Hallazgo 4](img/Hallazgo-4.png) |
| 5 | **Configuración JSON en Fetch/XHR:** Descarga de parámetros de seguimiento y píxeles en formato JSON (`json?portalId=20193302`). | ![Hallazgo 5](img/Hallazgo-5.png) |
| 6 | **Sobrecarga de red y precarga de rutas:** Total de `251` solicitudes, `17,5 MB` de recursos, carga en `4,50 s` y precarga de `contact-us` / `book-a-demo`. | ![Hallazgo 6](img/Hallazgo-6.png) |
| 7 | **Cookies de sesión y rastreo:** Gestión de cookies `__cf_bm` (`HttpOnly`/`Secure`), `__hssrc`, `__hstc`, `hubspotutk` y `messagesUtk` (`SameSite=Lax`). | ![Hallazgo 7](img/Hallazgo-7.png) |
| 8 | **Persistencia en localStorage con URL limpia:** Almacenamiento de preferencias en `framerCookiesConsentMode` manteniendo `https://petdesk.com` sin parámetros. | ![Hallazgo 8](img/Hallazgo-8.png) |
| 9 | **Bloqueo y tiempo de espera en auditoría:** Error `NO_FCP` en la primera ejecución de Lighthouse por saturación de caché e `IndexedDB`. | ![Hallazgo 9](img/Hallazgo-9.png) |
| 10 | **Puntajes globales de Lighthouse:** Resultados finales en `https://petdesk.com/`: Rendimiento `42`, Accesibilidad `88`, Prácticas recomendadas `96` y SEO `92`. | ![Hallazgo 10](img/Hallazgo-10.png) |

## 7. Tres mejoras que hice en mi versión (H1.3)

1. **Rendimiento (Arquitectura sin dependencias externas y carga diferida `defer`):** Se eliminaron los rastreadores y scripts de terceros bloqueantes presentes en PetDesk (que cargaban 251 solicitudes y 17,5 MB) y se configuró `<script src="main.js" defer></script>` en `index.html`, `listado.html` y `detalle.html`, logrando renderizado inmediato sin bloquear el hilo principal (**58 → 100** en Lighthouse).
2. **Accesibilidad (Enlace de salto, foco visible de alto contraste y ARIA):** Se incorporó un enlace directo al contenido principal (`<a href="#main-content" class="skip-link">`), regiones dinámicas `aria-live="polite"` para el contador de pacientes y contornos `:focus-visible` de `3px` de alto contraste para navegación completa por teclado (**85 → 94** en Lighthouse).
3. **Experiencia de Usuario / UX clínica (Atajo de teclado `/` y filtrado en tiempo real sin recargas):** Se reemplazó el embudo comercial del sitio original por un flujo operativo directo donde el personal veterinario puede enfocar el buscador desde cualquier vista presionando la tecla `/` y filtrar expedientes por mascota, raza o tutor al instante sin recargar la página.
