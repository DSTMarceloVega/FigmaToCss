import { Component } from '@angular/core';

@Component({
  selector: 'app-marketing-compare-page',
  templateUrl: './marketing-compare-page.component.html',
  styleUrl: './marketing-compare-page.component.scss',
})
export class MarketingComparePageComponent {
  protected readonly issues = [
    'Colores y espacios definidos por pagina sin un vocabulario comun.',
    'Cards con radios y sombras inconsistentes.',
    'CTA, chips y paneles duplicados con cambios minimos.',
    'Costo alto para alinear la pagina con nuevas decisiones de Figma.',
  ];

  protected readonly originalSnippet = `<section class="hero">
  <h1>Scale design without chaos</h1>
  <p>Texto y botones definidos solo para esta pagina.</p>
</section>

.hero {
  padding: 42px 38px;
  border-radius: 24px;
  background: #fef7ee;
}

.hero .cta {
  background: #0f7a74;
  border-radius: 999px;
}`;

  protected readonly refactorSnippet = `<section class="page-block marketing-refined">
  <div class="section-heading">
    <span class="eyebrow">Launch layer</span>
    <h2>Scale design without chaos</h2>
    <p>La pagina se arma con piezas del sistema.</p>
  </div>

  <div class="action-row">
    <a class="btn-primary">Book workshop</a>
    <a class="btn-secondary">View style pages</a>
  </div>
</section>`;
}
