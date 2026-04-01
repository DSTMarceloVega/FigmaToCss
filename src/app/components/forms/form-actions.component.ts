import { Component, ViewEncapsulation, input } from '@angular/core';

@Component({
  selector: 'app-form-actions',
  standalone: true,
  templateUrl: './form-actions.component.html',
  styleUrl: './form-actions.component.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'form-actions-host',
    '[class.form-actions-host--end]': "align() === 'end'",
    '[class.form-actions-host--between]': "align() === 'between'",
  },
})
export class FormActionsComponent {
  readonly align = input<'start' | 'end' | 'between'>('start');
}
