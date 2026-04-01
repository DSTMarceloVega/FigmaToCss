import { Routes } from '@angular/router';
import { AppShellComponent } from './layout/app-shell.component';
import { DashboardComparePageComponent } from './pages/dashboard-compare/dashboard-compare-page.component';
import { FormsComparePageComponent } from './pages/forms-compare/forms-compare-page.component';
import { GuidePageComponent } from './pages/guide/guide-page.component';
import { HomePageComponent } from './pages/home/home-page.component';
import { MarketingComparePageComponent } from './pages/marketing-compare/marketing-compare-page.component';
import { ResponsiveReferencePageComponent } from './pages/responsive-reference/responsive-reference-page.component';
import { StyleSystemPageComponent } from './pages/style-system/style-system-page.component';

export const routes: Routes = [
  {
    path: '',
    component: AppShellComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        component: HomePageComponent,
        title: 'Figma to CSS | Inicio',
      },
      {
        path: 'guia',
        component: GuidePageComponent,
        title: 'Figma to CSS | Guia',
      },
      {
        path: 'sistema-estilos',
        component: StyleSystemPageComponent,
        title: 'Figma to CSS | Sistema de estilos',
      },
      {
        path: 'referencia-responsive',
        component: ResponsiveReferencePageComponent,
        title: 'Figma to CSS | Responsive reference',
      },
      {
        path: 'ejemplos/marketing',
        component: MarketingComparePageComponent,
        title: 'Figma to CSS | Pagina marketing',
      },
      {
        path: 'ejemplos/dashboard',
        component: DashboardComparePageComponent,
        title: 'Figma to CSS | Pagina dashboard',
      },
      {
        path: 'ejemplos/formularios',
        component: FormsComparePageComponent,
        title: 'Figma to CSS | Pagina formularios',
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
