import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EXPERIENCES, ExperienceItem } from '../../data/portfolio.data';

@Component({
  selector: 'app-experience',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="experiencia" class="border-t border-forest/10 bg-ivory py-16 sm:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="max-w-2xl">
          <span
            class="inline-block rounded-full bg-sage px-3 py-1 text-xs font-semibold tracking-wide text-forest uppercase"
          >
            Trajetória Profissional
          </span>
          <h2 class="mt-3 font-serif text-3xl font-bold tracking-tight text-forest sm:text-4xl">
            Experiência Profissional e Atuação Docente
          </h2>
          <p class="mt-3 text-base leading-relaxed text-muted">
            Percurso contínuo na rede estadual, ensino técnico profissionalizante, ensino
            fundamental e musicalização.
          </p>
        </div>

        <ol
          class="relative mt-10 space-y-6 before:absolute before:top-3 before:bottom-3 before:left-4 before:w-0.5 before:bg-forest/15 sm:before:left-6"
        >
          @for (item of experiences; track item.id) {
            <li class="relative pl-12 sm:pl-16">
              <!-- Timeline marker -->
              <span
                [class]="
                  item.isCurrent
                    ? 'absolute top-5 left-2 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-accent ring-4 ring-sage sm:left-4'
                    : 'absolute top-5 left-2.5 flex h-3 w-3 rounded-full bg-forest/70 ring-4 ring-ivory sm:left-4.5'
                "
                aria-hidden="true"
              ></span>

              <article
                class="cursor-pointer rounded-2xl border border-forest/12 bg-white p-5 shadow-xs transition-colors hover:border-emerald-accent/60 sm:p-6"
              >
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="flex flex-wrap items-center gap-2">
                    <span
                      [class]="
                        item.isCurrent
                          ? 'rounded-full bg-forest px-3 py-1 text-xs font-semibold text-white'
                          : 'rounded-full bg-sage px-3 py-1 text-xs font-semibold text-forest'
                      "
                    >
                      {{ item.period }}
                    </span>

                    <span
                      class="rounded-full border border-forest/15 bg-ivory px-3 py-1 text-xs font-medium text-muted"
                    >
                      {{ getTypeLabel(item.type) }}
                    </span>
                  </div>

                  @if (item.isCurrent) {
                    <span
                      class="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-mid"
                    >
                      <span
                        class="h-2 w-2 rounded-full bg-emerald-accent"
                        aria-hidden="true"
                      ></span>
                      Atuação Atual
                    </span>
                  }
                </div>

                <h3 class="mt-3 font-serif text-lg font-bold text-forest sm:text-xl">
                  {{ item.institution }}
                </h3>

                <p class="mt-1 text-sm font-semibold text-ink">
                  {{ item.role }}
                  <span class="font-normal text-muted"> — {{ item.subjectAndLevel }}</span>
                </p>
              </article>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class ExperienceComponent {
  protected readonly experiences = EXPERIENCES;

  protected getTypeLabel(type: ExperienceItem['type']): string {
    switch (type) {
      case 'regencia':
        return 'Regência Docente';
      case 'autonomo':
        return 'Atuação Independente';
      case 'estagio':
        return 'Estágio Supervisionado';
    }
  }
}
