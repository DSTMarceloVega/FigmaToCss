import { Component } from '@angular/core';

@Component({
  selector: 'app-dashboard-compare-page',
  templateUrl: './dashboard-compare-page.component.html',
  styleUrl: './dashboard-compare-page.component.scss',
})
export class DashboardComparePageComponent {
  protected readonly gains = [
    'Cabecera, metricas y tabla se alinean a patrones compartidos.',
    'Estados de filtro y KPI usan la misma escala visual del sistema.',
    'El dashboard nuevo puede crecer con widgets adicionales sin romper consistencia.',
  ];

  protected readonly originalSnippet = `<div class="stats-row">
  <div class="stat stat-blue">Active clients</div>
  <div class="stat stat-green">NPS</div>
</div>

.stat-blue { background: #dff3ff; border-radius: 18px; }
.stat-green { background: #dbf5e3; border-radius: 14px; }`;

  protected readonly refactorSnippet = `<section class="dashboard-refined">
  <header class="page-block">
    <div class="section-heading">
      <span class="eyebrow">Ops overview</span>
      <h2>Service health and delivery pulse</h2>
    </div>
  </header>

  <div class="three-column">
    <article class="info-card">...</article>
    <article class="info-card">...</article>
    <article class="info-card">...</article>
  </div>
</section>`;
}
