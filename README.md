# DIAMOND Engineering & Construction

## Arquitectura

- **Experiencia:** Next.js App Router + TypeScript, Tailwind y Framer Motion.
- **Visualización:** React Three Fiber para activos 3D y gemelos digitales.
- **Contenido:** `lib/content.ts` como semilla para migrar a un CMS o panel administrativo.
- **Integraciones futuras:** rutas `app/api/*` para CRM, motor IA, generación de PDF, autenticación y almacenamiento BIM.
- **Internacionalización:** estructura SEO preparada con `hreflang`; el selector visual admite ES, EN, FR, 中文 y 日本語. La siguiente etapa conectará catálogos de texto por locale y rutas localizadas.

## Etapas

1. **Completada — Plataforma editorial:** identidad, hero cinematográfico, navegación, capacidades, experiencia 3D, simulador y CTA de WhatsApp.
2. **Producto:** CMS/panel de administración, proyectos filtrables, fichas de casos y PDF corporativo descargable.
3. **Inteligencia:** API segura para chatbot, motor de cotización con reglas de negocio y carga/visor BIM.
4. **Operación global:** traducción editorial completa, analítica consentida, SEO técnico por mercado y despliegue.

## Desarrollo

Instale Node.js 20+ y ejecute:

```bash
npm install
npm run dev
```

Para producción:

```bash
npm run build
npm start
```

Antes de lanzar, sustituya el número de WhatsApp de `components/quote-simulator.tsx` y el vídeo de demostración por activos propios con licencia.
