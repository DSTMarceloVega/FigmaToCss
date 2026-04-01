import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormActionsComponent } from '../../components/forms/form-actions.component';
import { FormFieldControlDirective } from '../../components/forms/form-field-control.directive';
import { FormFieldComponent } from '../../components/forms/form-field.component';
import { FormGridComponent } from '../../components/forms/form-grid.component';
import { FormPageLayoutComponent } from '../../components/forms/form-page-layout.component';
import { FormSectionComponent } from '../../components/forms/form-section.component';

@Component({
  selector: 'app-forms-compare-page',
  imports: [
    ReactiveFormsModule,
    FormActionsComponent,
    FormFieldControlDirective,
    FormFieldComponent,
    FormGridComponent,
    FormPageLayoutComponent,
    FormSectionComponent,
  ],
  templateUrl: './forms-compare-page.component.html',
  styleUrl: './forms-compare-page.component.scss',
})
export class FormsComparePageComponent {
  private readonly formBuilder = inject(FormBuilder).nonNullable;

  protected readonly painPoints = [
    'Campos, labels y ayudas visuales definidos por pantalla.',
    'Estados de error y exito sin una semantica visual comun.',
    'Grillas y agrupaciones de formulario construidas con CSS puntual.',
    'Dificultad para crear nuevos formularios manteniendo consistencia.',
  ];

  protected readonly refactorBenefits = [
    'Campos, grupos y acciones se apoyan en patrones reutilizables.',
    'Estados visuales derivados de tokens y roles semanticos.',
    'La pagina puede escalar a formularios mas largos sin multiplicar CSS.',
    'El layout ya resuelve escenarios de multipaso y sidebar/resumen.',
    'form-field ahora resuelve mensajes automaticos desde Reactive Forms.',
    'El control proyectado recibe id y atributos ARIA automaticamente.',
  ];

  protected readonly accountForm = this.formBuilder.group({
    name: this.formBuilder.control('Maria Vega', [Validators.required, Validators.minLength(3)]),
    company: this.formBuilder.control('Northwind Labs', [Validators.required]),
    email: this.formBuilder.control('maria@northwind.io', [Validators.required, Validators.email]),
    plan: this.formBuilder.control('', [Validators.required]),
    seats: this.formBuilder.control(24, [Validators.required, Validators.min(1), Validators.max(250)]),
    notes: this.formBuilder.control('', [Validators.maxLength(280)]),
  });

  protected readonly originalSnippet = `<div class="signup-form">
  <label>Name</label>
  <input class="input-large" />
  <label>Company</label>
  <input class="input-outline" />
  <button class="save-btn">Create account</button>
</div>`;

  protected readonly refactorSnippet = `<app-form-field label="Email" wide>
  <input form-field-control formControlName="email" type="email" />
</app-form-field>`;

  constructor() {
    this.accountForm.controls.name.markAsTouched();
    this.accountForm.controls.email.markAsTouched();
    this.accountForm.controls.plan.markAsTouched();
  }

  protected get summaryItems(): string[] {
    const raw = this.accountForm.getRawValue();

    return [
      `Cliente: ${raw.company || 'Pendiente'}`,
      `Plan seleccionado: ${raw.plan || 'Pendiente'}`,
      `Seats: ${raw.seats}`,
      `Owner: ${raw.name || 'Pendiente'}`,
    ];
  }

  protected get validationState(): string {
    return this.accountForm.valid ? 'Ready to submit' : 'Validation pending';
  }

  protected submitDemo(): void {
    this.accountForm.markAllAsTouched();
  }
}
