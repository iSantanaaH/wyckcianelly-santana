import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import {
  CREDENTIALS,
  CredentialCategory,
  CURRICULUM_DOCUMENT,
} from '../../data/credentials.data';

type FilterOption = 'all' | CredentialCategory;

interface FilterTab {
  id: FilterOption;
  label: string;
}

@Component({
  selector: 'app-credentials',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="formacao" class="border-t border-forest/10 bg-ivory py-16 sm:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div class="max-w-2xl">
            <span
              class="inline-block rounded-full bg-sage px-3 py-1 text-xs font-semibold tracking-wide text-forest uppercase"
            >
              Documentação Comprobatória
            </span>
            <h2 class="mt-3 font-serif text-3xl font-bold tracking-tight text-forest sm:text-4xl">
              Formação Acadêmica, Diplomas e Certificados
            </h2>
            <p class="mt-3 text-base leading-relaxed text-muted">
              Consulte e baixe individualmente os diplomas de graduação, certificados de
              pós-graduação, qualificação complementar e o currículo completo em PDF.
            </p>
          </div>

          <a
            [href]="curriculum.pdfPath"
            [attr.download]="curriculum.downloadFilename"
            class="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-xl bg-forest px-5 py-3.5 text-sm font-semibold text-white shadow-md shadow-forest/15 transition-all hover:-translate-y-0.5 hover:bg-forest-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            <svg
              class="h-4 w-4 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              aria-hidden="true"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"
              />
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M14 2v6h6M12 18v-6m0 6-3-3m3 3 3-3"
              />
            </svg>
            <span>{{ curriculum.title }}</span>
          </a>
        </div>

        <!-- Category filter tabs -->
        <div
          class="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filtrar formação por categoria"
        >
          @for (tab of filterTabs; track tab.id) {
            <button
              type="button"
              role="tab"
              [attr.aria-selected]="activeFilter() === tab.id"
              (click)="setFilter(tab.id)"
              [class]="
                activeFilter() === tab.id
                  ? 'cursor-pointer rounded-full bg-forest px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors sm:text-sm'
                  : 'cursor-pointer rounded-full border border-forest/15 bg-white px-4 py-2 text-xs font-medium text-forest transition-colors hover:bg-sage-soft sm:text-sm'
              "
            >
              {{ tab.label }}
            </button>
          }
        </div>

        <!-- Credentials Grid -->
        <div class="mt-8 grid gap-6 md:grid-cols-2">
          @for (credential of filteredCredentials(); track credential.id) {
            <article
              class="cursor-pointer flex flex-col justify-between rounded-2xl border border-forest/12 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-emerald-accent/70 hover:shadow-md"
            >
              <div>
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <span
                    class="inline-flex items-center rounded-full bg-sage px-3 py-1 text-xs font-semibold text-forest"
                  >
                    {{ credential.categoryLabel }}
                  </span>

                  <span class="text-xs font-medium text-forest-mid">
                    {{ credential.completionInfo }}
                  </span>
                </div>

                <h3 class="mt-4 font-serif text-xl font-bold leading-snug text-forest">
                  {{ credential.title }}
                </h3>

                <p class="mt-2 text-sm font-semibold text-ink">
                  {{ credential.institution }}
                </p>
                <p class="text-xs font-medium text-muted">
                  {{ credential.location }}
                </p>

                <p class="mt-3 rounded-lg bg-sage-soft px-3 py-2 text-xs font-medium text-forest">
                  {{ credential.workloadOrRegistry }}
                </p>

                <ul class="mt-4 space-y-2 text-sm text-muted">
                  @for (highlight of credential.highlights; track highlight) {
                    <li class="flex items-start gap-2">
                      <svg
                        class="mt-0.5 h-4 w-4 shrink-0 text-emerald-accent"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2.2"
                        aria-hidden="true"
                      >
                        <path stroke-linecap="round" stroke-linejoin="round" d="m5 13 4 4L19 7" />
                      </svg>
                      <span>{{ highlight }}</span>
                    </li>
                  }
                </ul>
              </div>

              <div class="mt-6 border-t border-forest/10 pt-4">
                @if (credential.pdfPath && credential.downloadFilename) {
                  <a
                    [href]="credential.pdfPath"
                    [attr.download]="credential.downloadFilename"
                    class="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-forest bg-forest px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-forest-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest sm:w-auto"
                    [attr.aria-label]="
                      (credential.documentLabel || 'Baixar documento') + ' — ' + credential.title
                    "
                  >
                    <svg
                      class="h-4 w-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      aria-hidden="true"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M12 3v12m0 0-4-4m4 4 4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"
                      />
                    </svg>
                    <span>{{ credential.documentLabel || 'Baixar Documento (PDF)' }}</span>
                  </a>
                } @else {
                  <span
                    class="inline-flex items-center gap-2 rounded-xl border border-forest/15 bg-ivory px-3.5 py-2 text-xs font-medium text-muted"
                  >
                    <svg
                      class="h-4 w-4 shrink-0 text-forest-mid"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" />
                      <path stroke-linecap="round" stroke-linejoin="round" d="M12 16v-4m0-4h.01" />
                    </svg>
                    <span>Consta no currículo • Comprovante disponível para apresentação</span>
                  </span>
                }
              </div>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class CredentialsComponent {
  protected readonly curriculum = CURRICULUM_DOCUMENT;
  protected readonly activeFilter = signal<FilterOption>('all');

  protected readonly filterTabs: FilterTab[] = [
    { id: 'all', label: 'Todos (5)' },
    { id: 'graduacao', label: 'Licenciaturas (2)' },
    { id: 'pos', label: 'Pós-Graduações (2)' },
    { id: 'complementar', label: 'Complementar (1)' },
  ];

  protected readonly filteredCredentials = computed(() => {
    const filter = this.activeFilter();
    if (filter === 'all') {
      return CREDENTIALS;
    }
    return CREDENTIALS.filter((item) => item.category === filter);
  });

  protected setFilter(filter: FilterOption): void {
    this.activeFilter.set(filter);
  }
}
