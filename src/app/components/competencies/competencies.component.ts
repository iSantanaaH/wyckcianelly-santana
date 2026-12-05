import { ChangeDetectionStrategy, Component } from '@angular/core';
import { COMPETENCIES } from '../../data/portfolio.data';

@Component({
  selector: 'app-competencies',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="competencias" class="border-t border-forest/10 bg-white py-16 sm:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl">
          <span
            class="inline-block rounded-full bg-sage px-3 py-1 text-xs font-semibold tracking-wide text-forest uppercase"
          >
            Competências Pedagógicas
          </span>
          <h2 class="mt-3 font-serif text-3xl font-bold tracking-tight text-forest sm:text-4xl">
            Frentes de atuação em sala de aula e projetos escolares
          </h2>
          <p class="mt-3 text-base leading-relaxed text-muted">
            Prática pedagógica estruturada para conectar excelência científica, planejamento
            curricular alinhado à BNCC e projetos interdisciplinares.
          </p>
        </div>

        <div class="mt-10 grid gap-6 sm:grid-cols-2">
          @for (area of competencies; track area.id) {
            <article
              class="cursor-pointer group rounded-2xl border border-forest/12 bg-ivory p-6 transition-all duration-200 hover:border-emerald-accent hover:bg-sage-soft/40 hover:shadow-sm sm:p-7"
            >
              <div class="flex items-start gap-4">
                <span
                  class="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-forest text-sage shadow-sm transition-transform duration-200 group-hover:scale-105"
                  aria-hidden="true"
                >
                  @switch (area.icon) {
                    @case ('dna') {
                      <svg
                        class="h-6 w-6"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M7 4c0 4 10 4 10 8s-10 4-10 8M17 4c0 4-10 4-10 8s10 4 10 8M8 7h8M8 17h8"
                        />
                      </svg>
                    }
                    @case ('compass') {
                      <svg
                        class="h-6 w-6"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"
                        />
                        <rect x="9" y="3" width="6" height="4" rx="1" />
                        <path stroke-linecap="round" stroke-linejoin="round" d="m9 14 2 2 4-4" />
                      </svg>
                    }
                    @case ('leaf') {
                      <svg
                        class="h-6 w-6"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"
                        />
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"
                        />
                      </svg>
                    }
                    @case ('music') {
                      <svg
                        class="h-6 w-6"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                      >
                        <path stroke-linecap="round" stroke-linejoin="round" d="M9 18V5l12-2v13" />
                        <circle cx="6" cy="18" r="3" />
                        <circle cx="18" cy="16" r="3" />
                      </svg>
                    }
                  }
                </span>

                <div>
                  <h3 class="font-serif text-xl font-bold text-forest">
                    {{ area.title }}
                  </h3>
                  <p class="mt-2 text-sm leading-relaxed text-muted">
                    {{ area.summary }}
                  </p>
                </div>
              </div>

              <ul class="mt-5 flex flex-wrap gap-2" aria-label="Temas e habilidades">
                @for (topic of area.topics; track topic) {
                  <li
                    class="rounded-full border border-forest/15 bg-white px-3 py-1 text-xs font-medium text-forest"
                  >
                    {{ topic }}
                  </li>
                }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class CompetenciesComponent {
  protected readonly competencies = COMPETENCIES;
}
