import {
  AbstractControl,
  NgControl,
  ValidationErrors,
} from '@angular/forms';
import {
  booleanAttribute,
  Component,
  ViewEncapsulation,
  computed,
  contentChild,
  effect,
  input,
} from '@angular/core';
import { FormFieldControlDirective } from './form-field-control.directive';

type FieldState = 'auto' | 'default' | 'good' | 'error';
type ErrorMessageMap = Record<string, string>;

let nextFieldId = 0;

@Component({
  selector: 'app-form-field',
  standalone: true,
  templateUrl: './form-field.component.html',
  styleUrl: './form-field.component.scss',
  encapsulation: ViewEncapsulation.None,
  host: {
    class: 'form-field',
    '[class.form-field--good]': "resolvedState() === 'good'",
    '[class.form-field--error]': "resolvedState() === 'error'",
    '[class.form-field--wide]': 'wide()',
  },
})
export class FormFieldComponent {
  readonly label = input.required<string>();
  readonly hint = input('');
  readonly state = input<FieldState>('auto');
  readonly wide = input(false, { transform: booleanAttribute });
  readonly control = input<AbstractControl | null>(null);
  readonly errorMessages = input<ErrorMessageMap>({});

  protected readonly controlId = `form-field-control-${++nextFieldId}`;
  protected readonly hintId = `${this.controlId}-hint`;

  private readonly projectedControl = contentChild(FormFieldControlDirective);
  private readonly ngControl = contentChild(NgControl, { descendants: true });
  private readonly activeControl = computed(
    () => this.control() ?? this.projectedControl()?.ngControl?.control ?? this.ngControl()?.control ?? null,
  );
  private readonly shouldShowErrors = computed(() => {
    const control = this.activeControl();
    return !!control && control.invalid && (control.touched || control.dirty);
  });

  protected readonly resolvedState = computed<'default' | 'good' | 'error'>(() => {
    const manualState = this.state();
    if (manualState !== 'auto') {
      return manualState;
    }

    const control = this.activeControl();
    if (!control) {
      return 'default';
    }

    if (this.shouldShowErrors()) {
      return 'error';
    }

    if (control.valid && (control.touched || control.dirty) && this.hasValue(control.value)) {
      return 'good';
    }

    return 'default';
  });

  protected readonly message = computed(() => {
    if (this.shouldShowErrors()) {
      return this.resolveErrorMessage(this.activeControl()?.errors ?? null);
    }

    return this.hint();
  });

  constructor() {
    effect(() => {
      const projectedControl = this.projectedControl();
      if (!projectedControl) {
        return;
      }

      projectedControl.controlId = this.controlId;
      projectedControl.describedById = this.message() ? this.hintId : null;

      const control = this.activeControl();
      projectedControl.ariaInvalid = control ? (control.invalid ? 'true' : 'false') : null;
    });
  }

  private resolveErrorMessage(errors: ValidationErrors | null): string {
    if (!errors) {
      return this.hint();
    }

    const customMessages = this.errorMessages();
    for (const [key, value] of Object.entries(errors)) {
      if (customMessages[key]) {
        return customMessages[key];
      }

      switch (key) {
        case 'required':
          return 'Este campo es obligatorio.';
        case 'requiredTrue':
          return 'Debes confirmar esta opcion.';
        case 'email':
          return 'Ingresa un correo valido.';
        case 'minlength':
          return `Debe tener al menos ${this.readNumericProperty(value, 'requiredLength')} caracteres.`;
        case 'maxlength':
          return `Debe tener como maximo ${this.readNumericProperty(value, 'requiredLength')} caracteres.`;
        case 'min':
          return `El valor minimo permitido es ${this.readNumericProperty(value, 'min')}.`;
        case 'max':
          return `El valor maximo permitido es ${this.readNumericProperty(value, 'max')}.`;
        case 'pattern':
          return 'El formato ingresado no es valido.';
        default:
          return 'El valor ingresado no es valido.';
      }
    }

    return this.hint();
  }

  private hasValue(value: unknown): boolean {
    if (value === null || value === undefined) {
      return false;
    }

    if (typeof value === 'string') {
      return value.trim().length > 0;
    }

    if (Array.isArray(value)) {
      return value.length > 0;
    }

    return true;
  }

  private readNumericProperty(value: unknown, property: string): number {
    if (typeof value === 'object' && value !== null && property in value) {
      const record = value as Record<string, unknown>;
      const result = record[property];
      return typeof result === 'number' ? result : 0;
    }

    return 0;
  }
}
