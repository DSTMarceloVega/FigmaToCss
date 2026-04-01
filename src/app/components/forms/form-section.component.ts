import { Component, ViewEncapsulation, input } from '@angular/core';

@Component({
  selector: 'app-form-section',
  standalone: true,
  templateUrl: './form-section.component.html',
  styleUrl: './form-section.component.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'form-section-host',
    '[class.form-section-host--highlighted]': "appearance() === 'highlighted'",
  },
})
export class FormSectionComponent {
  readonly eyebrow = input('');
  readonly title = input.required<string>();
  readonly description = input('');
  readonly appearance = input<'default' | 'highlighted'>('default');
}
