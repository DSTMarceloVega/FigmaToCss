import { Directive, ElementRef, inject } from '@angular/core';
import { NgControl } from '@angular/forms';

@Directive({
  selector: '[form-field-control]',
  standalone: true,
  host: {
    '[attr.id]': 'controlId || null',
    '[attr.aria-describedby]': 'describedById || null',
    '[attr.aria-invalid]': 'ariaInvalid',
  },
})
export class FormFieldControlDirective {
  readonly elementRef = inject(ElementRef<HTMLElement>);
  readonly ngControl = inject(NgControl, { optional: true, self: true });

  controlId: string | null = null;
  describedById: string | null = null;
  ariaInvalid: 'true' | 'false' | null = null;
}
