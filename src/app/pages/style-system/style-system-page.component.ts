import { Component } from '@angular/core';

type TokenPreview = {
  label: string;
  varName: string;
  sample: string;
  usage: string;
};

type ScalePreview = {
  label: string;
  value: string;
  usage: string;
};

@Component({
  selector: 'app-style-system-page',
  templateUrl: './style-system-page.component.html',
  styleUrl: './style-system-page.component.scss',
})
export class StyleSystemPageComponent {
  protected readonly colorTokens: TokenPreview[] = [
    {
      label: 'Canvas',
      varName: '--figma-color-bg',
      sample: '#f4efe8',
      usage: 'Fondo general de la aplicacion.',
    },
    {
      label: 'Surface',
      varName: '--figma-color-surface',
      sample: '#fffaf4',
      usage: 'Cards, paneles y contenedores.',
    },
    {
      label: 'Ink',
      varName: '--figma-color-ink',
      sample: '#1d1b19',
      usage: 'Titulos y texto principal.',
    },
    {
      label: 'Accent',
      varName: '--figma-color-accent',
      sample: '#0b6e69',
      usage: 'CTA, links y enfasis.',
    },
    {
      label: 'Accent strong',
      varName: '--figma-color-accent-strong',
      sample: '#034d49',
      usage: 'Hover, fondos densos y contrastes.',
    },
    {
      label: 'Highlight',
      varName: '--figma-color-highlight',
      sample: '#ffd9a0',
      usage: 'Banners y llamados secundarios.',
    },
  ];

  protected readonly typeScale: ScalePreview[] = [
    { label: 'Display XL', value: 'var(--figma-step-5)', usage: 'Hero titles y portadas.' },
    { label: 'Heading L', value: 'var(--figma-step-4)', usage: 'Titulos de seccion.' },
    { label: 'Heading M', value: 'var(--figma-step-2)', usage: 'Cards y modulos.' },
    { label: 'Body', value: 'var(--figma-step-0)', usage: 'Texto principal.' },
    { label: 'Label', value: 'var(--figma-step--1)', usage: 'Chips, eyebrow y metadata.' },
  ];

  protected readonly spacingScale: ScalePreview[] = [
    { label: '2', value: '0.5rem', usage: 'Gap entre label y valor.' },
    { label: '4', value: '1rem', usage: 'Padding base de item pequeno.' },
    { label: '5', value: '1.5rem', usage: 'Cards y modulos.' },
    { label: '6', value: '2rem', usage: 'Secciones principales.' },
    { label: '7', value: '3rem', usage: 'Separacion entre bloques mayores.' },
  ];

  protected readonly mappingSnippet = `Color style /Primary/600      -> --figma-color-accent
Text style /Heading/H1        -> var(--figma-step-5) + font-display
Effect /Card shadow           -> --figma-shadow-card
Corner radius /Large          -> --figma-radius-lg
Spacing /Section padding      -> --figma-space-6`;

  protected readonly componentSnippet = `<section class="page-block">
  <div class="section-heading">
    <span class="eyebrow">Hero module</span>
    <h2>Titulo reutilizable</h2>
    <p>Texto ligado a tokens y spacing del sistema.</p>
  </div>

  <div class="action-row">
    <a class="btn-primary">Accion principal</a>
    <a class="btn-secondary">Accion secundaria</a>
  </div>
</section>`;
}
