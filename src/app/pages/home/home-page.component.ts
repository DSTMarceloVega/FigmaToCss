import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

type SummaryCard = {
  title: string;
  body: string;
  route: string;
};

@Component({
  selector: 'app-home-page',
  imports: [RouterLink],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss',
})
export class HomePageComponent {
  protected readonly focusAreas: SummaryCard[] = [
    {
      title: 'Guia operativa',
      body: 'Paso a paso para extraer decisiones visuales de Figma y convertirlas en reglas CSS reusables.',
      route: '/guia',
    },
    {
      title: 'Paginas de estilo',
      body: 'Foundations, componentes y layouts base para que el equipo disene nuevas pantallas sin duplicar reglas.',
      route: '/sistema-estilos',
    },
    {
      title: 'Responsive reference',
      body: 'Una pagina dedicada resume el comportamiento esperado de cada patron en desktop, tablet y mobile.',
      route: '/referencia-responsive',
    },
  ];

  protected readonly workflow = [
    'Auditar Figma por tokens, patrones repetidos y variantes de componentes.',
    'Crear paginas de estilo que separen foundations, componentes y layouts.',
    'Refactorizar paginas existentes por capas para reducir riesgo.',
    'Usar el mismo sistema para paginas nuevas sin volver a estilos ad hoc.',
  ];

  protected readonly deliverables = [
    'Sistema SCSS con variables globales y utilidades.',
    'Pagina Angular para documentar foundations y componentes.',
    'Pagina de referencia visual responsive para desktop, tablet y mobile.',
    'Ejemplos original vs refactorizada para una pagina marketing.',
    'Ejemplos original vs refactorizada para una pagina dashboard.',
    'Ejemplos original vs refactorizada para una pagina de formularios.',
    'Guia extensa en docs/figma-to-angular-guide.md.',
  ];

  protected readonly folderTree = `src/
  app/
    layout/
    pages/
      home/
      guide/
      style-system/
      responsive-reference/
      marketing-compare/
      dashboard-compare/
      forms-compare/
  styles/
    _tokens.scss
    _base.scss
    _utilities.scss
  docs/
    figma-to-angular-guide.md`;
}
