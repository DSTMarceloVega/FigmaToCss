import { Component, ViewEncapsulation, input } from '@angular/core';

@Component({
  selector: 'app-form-page-layout',
  standalone: true,
  templateUrl: './form-page-layout.component.html',
  styleUrl: './form-page-layout.component.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'form-page-layout-host',
  },
})
export class FormPageLayoutComponent {
  readonly eyebrow = input('');
  readonly title = input.required<string>();
  readonly description = input('');
  readonly currentStep = input<number | null>(null);
  readonly totalSteps = input<number | null>(null);
  readonly summaryTitle = input('Resumen');
}
