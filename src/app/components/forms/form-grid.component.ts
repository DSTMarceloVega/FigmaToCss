import { Component, ViewEncapsulation, input } from '@angular/core';

@Component({
  selector: 'app-form-grid',
  standalone: true,
  templateUrl: './form-grid.component.html',
  styleUrl: './form-grid.component.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'form-grid-host',
  },
})
export class FormGridComponent {
  readonly columns = input<2 | 3>(2);
}
