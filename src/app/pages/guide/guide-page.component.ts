import { Component } from '@angular/core';

type GuideSection = {
  step: string;
  objective: string;
  inputs: string[];
  actions: string[];
  outputs: string[];
};

@Component({
  selector: 'app-guide-page',
  templateUrl: './guide-page.component.html',
  styleUrl: './guide-page.component.scss',
})
export class GuidePageComponent {
  protected readonly sections: GuideSection[] = [
    {
      step: '01. Levantamiento en Figma',
      objective:
        'Detectar patrones repetidos y decisiones visuales que deben convertirse en reglas del sistema.',
      inputs: [
        'Paginas finales, componentes, variantes y prototipos de Figma.',
        'Nombres de estilos de color, texto, grid, radius y efectos.',
        'Lista de pantallas existentes a refactorizar.',
      ],
      actions: [
        'Inventariar colores por rol: fondo, texto, borde, enfasis, estados.',
        'Agrupar espaciados y radios en una escala corta reutilizable.',
        'Identificar componentes repetidos: hero, cards, tablas, formularios, paneles.',
      ],
      outputs: [
        'Mapa de tokens de Figma.',
        'Backlog de componentes candidatos.',
        'Lista de inconsistencias detectadas en paginas actuales.',
      ],
    },
    {
      step: '02. Construccion de paginas de estilo',
      objective:
        'Separar lo que es foundation de lo que es componente para evitar que cada pantalla invente CSS nuevo.',
      inputs: [
        'Mapa de tokens validado.',
        'Variantes principales de componentes y estados.',
      ],
      actions: [
        'Crear una pagina foundations con paleta, tipografia, spacing, sombras y radios.',
        'Crear una pagina component gallery con botones, cards, inputs, banners y tablas.',
        'Crear una pagina de layout patterns con stacks, grids, sidebars y hero sections.',
      ],
      outputs: [
        'Variables CSS globales.',
        'Clases utilitarias o componentes base con nombre estable.',
        'Criterios claros para cuando crear una nueva variante.',
      ],
    },
    {
      step: '03. Refactorizacion de paginas existentes',
      objective:
        'Migrar vistas sin reescribir todo de una vez, reduciendo riesgo funcional y visual.',
      inputs: [
        'Paginas productivas actuales.',
        'Sistema de estilos ya disponible.',
      ],
      actions: [
        'Tomar una pagina y reemplazar primero tipografia, colores y spacing por tokens.',
        'Mover bloques repetidos a componentes o patrones compartidos.',
        'Eliminar selectores demasiado especificos e inline styles residuales.',
      ],
      outputs: [
        'Pagina original estabilizada con fundamentos comunes.',
        'Pagina refactorizada con menor duplicacion.',
        'Checklist de deuda pendiente por cada vista.',
      ],
    },
    {
      step: '04. Creacion de paginas nuevas',
      objective:
        'Usar las paginas de estilo como catalogo para armar nuevas vistas sin partir desde cero.',
      inputs: [
        'Wireframe o frame de Figma para una nueva funcionalidad.',
        'Componentes y layouts ya refactorizados.',
      ],
      actions: [
        'Componer la pantalla solo con patrones existentes en primer intento.',
        'Crear variantes nuevas unicamente cuando el negocio lo exija.',
        'Documentar la decision en la pagina de estilo para el siguiente equipo.',
      ],
      outputs: [
        'Nueva pagina consistente con el resto del producto.',
        'Menor tiempo de implementacion.',
        'Menor desviacion entre Figma y codigo.',
      ],
    },
    {
      step: '05. Gobernanza del sistema',
      objective: 'Mantener el sistema vivo y evitar que las paginas vuelvan a divergir.',
      inputs: [
        'Repositorio con PRs recurrentes.',
        'Equipo de diseno y frontend trabajando sobre el mismo lenguaje.',
      ],
      actions: [
        'Revisar PRs contra tokens y patrones existentes.',
        'Actualizar naming cuando cambie el lenguaje de producto.',
        'Versionar componentes base y anotar variantes aprobadas.',
      ],
      outputs: [
        'Menos CSS huerfano.',
        'Menos decisiones repetidas en cada sprint.',
        'Refactorizaciones futuras mas cortas y previsibles.',
      ],
    },
  ];

  protected readonly doList = [
    'Nombrar tokens por rol visual y no por color hexadecimal.',
    'Mantener escalas cortas de spacing, radius y tipografia.',
    'Refactorizar por capas: foundations, componentes, layouts, pagina.',
    'Usar paginas de estilo como contrato entre Figma y Angular.',
  ];

  protected readonly avoidList = [
    'Copiar propiedades de Figma frame por frame sin agrupar patrones.',
    'Crear clases exclusivas por pantalla cuando ya existe un patron equivalente.',
    'Mezclar decisiones de layout con reglas de color o tipografia dentro del mismo selector.',
    'Esperar una refactorizacion total antes de desplegar mejoras parciales.',
  ];
}
