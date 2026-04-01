# Guia detallada: Figma a paginas de estilos y refactorizacion Angular 21

## Objetivo

Esta guia propone un flujo para convertir un diseno de Figma en:

1. Un sistema de estilos mantenible.
2. Una base de componentes y layouts reutilizables.
3. Una estrategia de refactorizacion para paginas existentes.
4. Un punto de partida consistente para paginas nuevas en Angular 21.

La idea central es que Figma no se transforma directo en paginas finales. Primero se transforma en
fundamentos del sistema.

## Flujo recomendado

### 1. Inventario de Figma

Recolectar antes de codificar:

- Color styles y variables.
- Text styles.
- Radius, shadows y blur.
- Grids, constraints y spacing repetidos.
- Variantes de componentes.
- Paginas o secciones repetidas.

Preguntas utiles:

- Que colores cumplen el mismo rol aunque tengan nombres distintos.
- Que tamanos tipograficos realmente se repiten.
- Que cards, headers, tablas y formularios aparecen en varias pantallas.
- Que partes del layout responden a un patron comun.
- Como se comporta cada pantalla en desktop, tablet y mobile.

Salida de esta etapa:

- Token map.
- Inventario de componentes.
- Lista de inconsistencias actuales en el sitio.
- Checklist responsive por breakpoint.

### 2. Construccion de paginas de estilo

Separar el sistema en tres niveles:

#### Foundations

Contiene:

- Colores por rol.
- Tipografia.
- Spacing.
- Radius.
- Shadows.
- Borders.

En codigo:

- Variables CSS globales.
- Escalas cortas y estables.
- Reglas de densidad visual por breakpoint.

Ejemplo:

```scss
:root {
  --figma-color-accent: #0b6e69;
  --figma-space-6: 2rem;
  --figma-radius-lg: 1.5rem;
  --figma-step-2: clamp(1.4rem, 1.18rem + 0.7vw, 1.8rem);
}
```

#### Components

Contiene:

- Botones.
- Cards.
- Chips.
- Inputs.
- Banners.
- Tablas.
- Campos y acciones de formularios.

Regla: cada componente debe depender de foundations, no de una pagina puntual.

#### Layout patterns

Contiene:

- Shell principal.
- Hero sections.
- Stacks verticales.
- Grids de 2 y 3 columnas.
- Sidebars.
- Paneles de dashboard.
- Form page layouts con resumen lateral o multipaso.

Regla: layout no debe redefinir paleta ni tipografia.

### 2.1. Responsive desde el inicio

El sistema debe salir de Figma con criterio responsive explicito. No conviene dejar desktop como
base unica y ajustar al final.

Tres rangos minimos recomendados:

- Desktop: 1024px o mas.
- Tablet: entre 721px y 1023px.
- Mobile: 720px o menos.

Que revisar en Figma antes de codificar:

- Como colapsan grids de 3 columnas a 2 y luego a 1.
- Que paneles laterales pasan debajo o encima del contenido principal.
- Que CTAs deben apilarse a ancho completo en mobile.
- Que campos de formulario deben ocupar ancho completo en mobile aunque en desktop sean de media columna.
- Que padding, gaps y radios deben compactarse en pantallas mas pequenas.

Regla operativa:

- Desktop define la composicion completa.
- Tablet reordena layout sin perder jerarquia.
- Mobile prioriza scroll vertical, lectura y targets tactiles.

## Estructura sugerida para Angular 21

```text
src/
  app/
    layout/
      app-shell.component.*
    pages/
      home/
      guide/
      style-system/
      marketing-compare/
      dashboard-compare/
      forms-compare/
    components/
      forms/
        form-field.*
        form-grid.*
        form-actions.*
        form-section.*
        form-page-layout.*
  styles/
    _tokens.scss
    _base.scss
    _utilities.scss
```

## Responsive por capas

### Foundations

El sistema base debe contemplar:

- Escala tipografica fluida o recortada por breakpoint.
- Spacing ajustado entre desktop, tablet y mobile.
- Radios y densidad visual mas contenidos en mobile.

Ejemplo de criterio:

- Desktop: secciones con `--figma-space-6`.
- Tablet: bajar a `--figma-space-5`.
- Mobile: bajar a `--figma-space-4`.

### Layout

Los layouts deben definir colapsos previsibles:

- `two-column` y `three-column` pasan a una sola columna cuando la densidad ya no es sostenible.
- Sidebars se vuelven bloques apilados.
- Navegaciones laterales pasan a encabezados apilados.
- Formularios con resumen lateral cambian el orden de lectura para mantener contexto.

### Components

Los componentes deben resolver comportamiento tactil y densidad:

- Botones en mobile ocupan ancho completo cuando son primarios del flujo.
- Chips y action rows se apilan cuando no caben en una fila.
- Cards reducen padding y radius en mobile.
- Inputs reducen padding sin perder altura tactil.

### Formularios

Para formularios y subcomponentes:

- `form-grid` puede ser de 2 o 3 columnas en desktop.
- En tablet conviene reducir la grilla de 3 a 2 columnas.
- En mobile todos los campos deben ir a una sola columna.
- `form-page-layout` debe mover el resumen lateral debajo o encima del contenido principal.
- `form-actions` debe apilar acciones en mobile.
- `form-field` debe mantener area tactil comoda y mensajes legibles.
- `form-section` debe compactar padding y radius en mobile.

## Convencion de traduccion Figma -> CSS

No nombrar por color bruto:

- Evitar `--green-1`
- Preferir `--figma-color-accent`

No nombrar por pagina:

- Evitar `.landing-primary-button`
- Preferir `.btn-primary`

No mezclar responsabilidades:

- Un token define una decision visual.
- Un componente define una pieza reutilizable.
- Un layout organiza componentes.
- Una pagina compone layouts y componentes.

## Ejemplo de pagina original y refactorizada

### Antes

```scss
.hero {
  padding: 42px 38px;
  border-radius: 24px;
  background: #fef7ee;
}

.hero .cta {
  background: #0f7a74;
}
```

Problemas:

- Valores aislados.
- Dificil de reutilizar.
- No hay trazabilidad con Figma.
- No hay reglas claras de colapso entre desktop, tablet y mobile.

### Despues

```html
<section class="page-block marketing-refined">
  <div class="section-heading">
    <span class="eyebrow">Launch layer</span>
    <h2>Scale design without chaos</h2>
  </div>

  <div class="action-row">
    <a class="btn-primary">Book workshop</a>
    <a class="btn-secondary">View style pages</a>
  </div>
</section>
```

Ventajas:

- La pagina depende del sistema y no al reves.
- Las decisiones de color, spacing y radius viven en foundations.
- La misma estructura sirve para nuevas paginas.
- El colapso a tablet y mobile queda definido en patrones compartidos.

## Estrategia de refactorizacion para paginas existentes

Orden recomendado:

1. Reemplazar colores y tipografia por tokens.
2. Reemplazar espacios y radios por la escala compartida.
3. Corregir el comportamiento responsive por breakpoint.
4. Extraer modulos repetidos.
5. Reducir selectores especificos por pagina.
6. Eliminar CSS duplicado u huerfano.

No conviene intentar una reescritura completa en un solo paso si la pagina ya esta en produccion.

## Estrategia de refactorizacion para paginas web existentes

### Nivel 1. Fundamentos

- Sustituir hexadecimales por variables.
- Sustituir medidas arbitrarias por escala.
- Unificar tipografia.
- Normalizar densidad visual entre desktop, tablet y mobile.

### Nivel 2. Modulos

- Reemplazar CTA duplicados por botones del sistema.
- Reemplazar cards sueltas por un patron comun.
- Reemplazar estados por chips o badges compartidos.
- Reemplazar formularios locales por `form-field`, `form-grid`, `form-section` y `form-actions`.

### Nivel 3. Layout

- Estabilizar stacks y grids.
- Separar header, body y side panels.
- Definir el reflow entre desktop, tablet y mobile.
- Evitar wrappers innecesarios.

### Nivel 4. Gobierno

- Validar que cualquier cambio futuro primero modifique tokens o componentes.
- Documentar nuevas variantes.
- Revisar PRs contra la pagina de estilo.
- Revisar siempre comportamiento en desktop, tablet y mobile.

## Estrategia para paginas nuevas

Para una pagina nueva:

1. Revisar Figma.
2. Validar el comportamiento desktop, tablet y mobile antes de construir.
3. Ver si el patron ya existe en la pagina de estilo.
4. Construir con componentes existentes.
5. Crear variante solo si no existe equivalencia clara.
6. Agregar la variante a la libreria visual.

Checklist responsive minimo:

- Desktop: jerarquia visual, densidad y columnas completas.
- Tablet: lectura comoda, reordenamiento de paneles y ancho util de formularios.
- Mobile: una columna, CTAs apilados, espaciado compacto y targets tactiles claros.

## Resultado esperado

Con este enfoque el equipo obtiene:

- Menos CSS duplicado.
- Menos divergencia entre Figma y Angular.
- Refactorizaciones parciales mas seguras.
- Onboarding mas simple para nuevas paginas y nuevos desarrolladores.
- Mejor previsibilidad del comportamiento responsive en desktop, tablet y mobile.
