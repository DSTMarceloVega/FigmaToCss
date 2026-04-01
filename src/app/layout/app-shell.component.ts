import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

type NavItem = {
  label: string;
  route: string;
  helper: string;
};

@Component({
  selector: 'app-shell',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app-shell.component.html',
  styleUrl: './app-shell.component.scss',
})
export class AppShellComponent {
  protected readonly navItems: NavItem[] = [
    {
      label: 'Inicio',
      route: '/',
      helper: 'Resumen del flujo y de los entregables.',
    },
    {
      label: 'Guia',
      route: '/guia',
      helper: 'Proceso detallado de Figma a Angular.',
    },
    {
      label: 'Sistema de estilos',
      route: '/sistema-estilos',
      helper: 'Tokens, componentes y reglas de composicion.',
    },
    {
      label: 'Responsive reference',
      route: '/referencia-responsive',
      helper: 'Comportamiento esperado por breakpoint para patrones clave.',
    },
    {
      label: 'Pagina marketing',
      route: '/ejemplos/marketing',
      helper: 'Comparacion original vs refactorizada.',
    },
    {
      label: 'Pagina dashboard',
      route: '/ejemplos/dashboard',
      helper: 'Refactorizacion de una pagina operativa.',
    },
    {
      label: 'Pagina formularios',
      route: '/ejemplos/formularios',
      helper: 'Comparacion de un flujo de captura original vs sistema reusable.',
    },
  ];
}
