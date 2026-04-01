import { Component, computed, signal } from '@angular/core';
import { FormActionsComponent } from '../../components/forms/form-actions.component';
import { FormFieldControlDirective } from '../../components/forms/form-field-control.directive';
import { FormFieldComponent } from '../../components/forms/form-field.component';
import { FormGridComponent } from '../../components/forms/form-grid.component';
import { FormPageLayoutComponent } from '../../components/forms/form-page-layout.component';
import { FormSectionComponent } from '../../components/forms/form-section.component';

type BreakpointId = 'desktop' | 'tablet' | 'mobile';
type ViewMode = 'single' | 'compare';
type PatternKind = 'shell' | 'grid' | 'actions' | 'form-grid' | 'form-layout';
type PatternFilterId = 'all' | PatternKind;

type BreakpointCard = {
  id: BreakpointId;
  label: string;
  range: string;
  intent: string;
  notes: string[];
};

type PatternOption = {
  id: PatternFilterId;
  label: string;
  detail: string;
};

type PatternSection = {
  kind: PatternKind;
  title: string;
  description: string;
  previews: Record<BreakpointId, { title: string; body: string }>;
};

@Component({
  selector: 'app-responsive-reference-page',
  imports: [
    FormActionsComponent,
    FormFieldControlDirective,
    FormFieldComponent,
    FormGridComponent,
    FormPageLayoutComponent,
    FormSectionComponent,
  ],
  templateUrl: './responsive-reference-page.component.html',
  styleUrl: './responsive-reference-page.component.scss',
})
export class ResponsiveReferencePageComponent {
  protected readonly breakpoints: BreakpointCard[] = [
    {
      id: 'desktop',
      label: 'Desktop',
      range: '1024px en adelante',
      intent: 'Composicion completa, lectura lateral y jerarquia maxima.',
      notes: [
        'Grids en 2 o 3 columnas.',
        'Sidebar visible cuando agrega contexto real.',
        'Form layouts con resumen lateral persistente.',
      ],
    },
    {
      id: 'tablet',
      label: 'Tablet',
      range: '721px a 1023px',
      intent: 'Reordenar sin perder contexto ni densidad de lectura.',
      notes: [
        'Grids de 3 columnas reducen a 2.',
        'Sidebars se apilan o cambian de orden.',
        'Paneles mantienen aire visual pero con menor padding.',
      ],
    },
    {
      id: 'mobile',
      label: 'Mobile',
      range: '720px o menos',
      intent: 'Una sola columna, targets tactiles claros y scroll vertical.',
      notes: [
        'Acciones apiladas a ancho completo.',
        'Formularios en una sola columna.',
        'Tarjetas y secciones compactan padding y radius.',
      ],
    },
  ];

  protected readonly viewMode = signal<ViewMode>('single');
  protected readonly selectedBreakpoint = signal<BreakpointId>('desktop');
  protected readonly selectedPattern = signal<PatternFilterId>('all');
  protected readonly primaryCompareBreakpoint = signal<BreakpointId>('desktop');
  protected readonly secondaryCompareBreakpoint = signal<BreakpointId>('mobile');
  protected readonly activeBreakpoint = computed(
    () => this.breakpoints.find((item) => item.id === this.selectedBreakpoint()) ?? this.breakpoints[0],
  );
  protected readonly compareBreakpoints = computed(() => [
    this.breakpoints.find((item) => item.id === this.primaryCompareBreakpoint()) ?? this.breakpoints[0],
    this.breakpoints.find((item) => item.id === this.secondaryCompareBreakpoint()) ?? this.breakpoints[2],
  ]);

  protected readonly patterns: PatternSection[] = [
    {
      kind: 'shell',
      title: 'Shell principal',
      description:
        'La estructura global debe priorizar navegacion lateral en desktop y lectura apilada en mobile.',
      previews: {
        desktop: {
          title: 'Rail persistente',
          body: 'Navegacion lateral visible y contenido principal amplio.',
        },
        tablet: {
          title: 'Rail apilado',
          body: 'La navegacion se convierte en cabecera y el contenido toma prioridad.',
        },
        mobile: {
          title: 'Flujo vertical',
          body: 'Todo se apila en una sola columna sin competir por ancho horizontal.',
        },
      },
    },
    {
      kind: 'grid',
      title: 'Grid de contenido',
      description:
        'Cards, ventajas o metricas deben tener colapsos previsibles entre 3, 2 y 1 columna.',
      previews: {
        desktop: {
          title: '3 columnas',
          body: 'Uso natural para highlights, beneficios o indicadores.',
        },
        tablet: {
          title: '2 columnas',
          body: 'La lectura sigue siendo compacta sin sacrificar legibilidad.',
        },
        mobile: {
          title: '1 columna',
          body: 'Cada bloque respira y evita scroll lateral.',
        },
      },
    },
    {
      kind: 'actions',
      title: 'Action row y CTAs',
      description:
        'Las acciones deben ser alineadas y densas en desktop, pero tactiles y apiladas en mobile.',
      previews: {
        desktop: {
          title: 'Fila compacta',
          body: 'CTA principal y secundarios conviven en una misma linea.',
        },
        tablet: {
          title: 'Fila flexible',
          body: 'La fila puede envolver sin perder jerarquia visual.',
        },
        mobile: {
          title: 'Columna tactil',
          body: 'Botones full width y ordenados por prioridad.',
        },
      },
    },
    {
      kind: 'form-grid',
      title: 'Form grid',
      description:
        'Los campos deben pasar de varias columnas a una sola sin perder orden ni jerarquia.',
      previews: {
        desktop: {
          title: '2 columnas + campo ancho',
          body: 'Campos cortos comparten fila y campos extensos ocupan ancho completo.',
        },
        tablet: {
          title: '2 columnas compactas',
          body: 'Se conserva la grilla mientras el ancho sigue siendo util.',
        },
        mobile: {
          title: '1 columna',
          body: 'Todo el formulario se vuelve lineal y facil de recorrer.',
        },
      },
    },
    {
      kind: 'form-layout',
      title: 'Form page layout',
      description:
        'Los formularios multipaso con resumen lateral deben reordenarse segun el ancho disponible.',
      previews: {
        desktop: {
          title: 'Main + sidebar',
          body: 'Resumen persistente a la derecha y paso actual visible.',
        },
        tablet: {
          title: 'Sidebar apilado arriba',
          body: 'El resumen sube para conservar contexto antes del formulario.',
        },
        mobile: {
          title: 'Flujo vertical',
          body: 'Paso, resumen y campos se consumen en un solo carril.',
        },
      },
    },
  ];

  protected readonly patternOptions: PatternOption[] = [
    {
      id: 'all',
      label: 'Todos',
      detail: 'Vista completa con todos los patrones del sistema.',
    },
    {
      id: 'shell',
      label: 'Shell principal',
      detail: 'Navegacion lateral, hero y cards del layout global.',
    },
    {
      id: 'grid',
      label: 'Grid de contenido',
      detail: 'Compara el colapso real entre 3, 2 y 1 columna.',
    },
    {
      id: 'actions',
      label: 'Action row',
      detail: 'Prioridad visual y botones tactiles por breakpoint.',
    },
    {
      id: 'form-grid',
      label: 'Form grid',
      detail: 'Densidad y jerarquia de campos en formularios.',
    },
    {
      id: 'form-layout',
      label: 'Form page layout',
      detail: 'Multipaso con sidebar o resumen contextual.',
    },
  ];

  protected readonly activePatternOption = computed(
    () => this.patternOptions.find((item) => item.id === this.selectedPattern()) ?? this.patternOptions[0],
  );
  protected readonly visiblePatterns = computed(() => {
    const currentPattern = this.selectedPattern();

    if (currentPattern === 'all') {
      return this.patterns;
    }

    return this.patterns.filter((pattern) => pattern.kind === currentPattern);
  });

  protected readonly sampleMetrics = ['Strategy', 'Delivery', 'Insights'];
  protected readonly summaryItems = [
    'Cliente: Northwind Labs',
    'Plan: Enterprise',
    'Seats: 24',
    'Estado: Pending review',
  ];

  protected selectBreakpoint(id: BreakpointId): void {
    this.selectedBreakpoint.set(id);
  }

  protected selectPattern(id: PatternFilterId): void {
    this.selectedPattern.set(id);
  }

  protected setViewMode(mode: ViewMode): void {
    this.viewMode.set(mode);
  }

  protected selectPrimaryCompareBreakpoint(id: BreakpointId): void {
    this.primaryCompareBreakpoint.set(id);
    if (this.secondaryCompareBreakpoint() === id) {
      this.secondaryCompareBreakpoint.set(this.getAlternateBreakpoint(id));
    }
  }

  protected selectSecondaryCompareBreakpoint(id: BreakpointId): void {
    this.secondaryCompareBreakpoint.set(id);
    if (this.primaryCompareBreakpoint() === id) {
      this.primaryCompareBreakpoint.set(this.getAlternateBreakpoint(id));
    }
  }

  protected isBreakpointHighlighted(id: BreakpointId): boolean {
    if (this.viewMode() === 'compare') {
      return this.primaryCompareBreakpoint() === id || this.secondaryCompareBreakpoint() === id;
    }

    return this.activeBreakpoint().id === id;
  }

  private getAlternateBreakpoint(id: BreakpointId): BreakpointId {
    switch (id) {
      case 'desktop':
        return 'tablet';
      case 'tablet':
        return 'mobile';
      case 'mobile':
        return 'desktop';
    }
  }
}
