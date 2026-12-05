import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TEACHER_PROFILE } from '../../data/portfolio.data';

interface AcademicHighlight {
  readonly label: string;
  readonly value: string;
}

@Component({
  selector: 'app-hero',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      id="inicio"
      class="botanical-grid relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      <div
        class="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-sage/60 blur-3xl"
        aria-hidden="true"
      ></div>
      <div
        class="pointer-events-none absolute bottom-0 -left-20 h-72 w-72 rounded-full bg-emerald-accent/15 blur-3xl"
        aria-hidden="true"
      ></div>

      <div
        class="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8"
      >
        <div class="lg:col-span-7">
          <div
            class="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-forest/15 bg-sage/75 px-3.5 py-1.5 text-xs font-semibold text-forest"
          >
            <span class="h-2 w-2 rounded-full bg-emerald-accent" aria-hidden="true"></span>
            <span>{{ profile.location }} ({{ profile.postalCode }})</span>
            <span class="text-forest/40" aria-hidden="true">•</span>
            <span>Disponibilidade Integral</span>
          </div>

          <h1
            class="font-serif text-3xl font-bold tracking-tight text-forest sm:text-5xl lg:leading-[1.15]"
          >
            {{ profile.name }}
          </h1>

          <p class="mt-4 text-base font-semibold text-forest-mid sm:text-xl">
            {{ profile.headline }}
          </p>

          <p class="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Atuação docente voltada à elevação dos indicadores de aprendizagem, ao rigor científico
            na preparação para o ENEM e vestibulares e à liderança de projetos interdisciplinares em
            Educação Ambiental, Sustentabilidade e Educação Musical alinhados à BNCC.
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#formacao"
              class="inline-flex items-center justify-center gap-2 rounded-xl bg-forest px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-forest/15 transition-all hover:-translate-y-0.5 hover:bg-forest-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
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
                  d="M12 14 2 9l10-5 10 5-10 5Z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"
                />
              </svg>
              <span>Ver Diplomas e Certificados</span>
            </a>

            <a
              [href]="profile.whatsappUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center justify-center gap-2 rounded-xl border border-forest/20 bg-white px-6 py-3.5 text-sm font-semibold text-forest shadow-sm transition-all hover:-translate-y-0.5 hover:border-emerald-accent hover:bg-sage-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
            >
              <svg
                class="h-4 w-4 shrink-0 text-forest-mid"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                aria-hidden="true"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"
                />
              </svg>
              <span>Falar no WhatsApp</span>
            </a>
          </div>

          <dl class="mt-10 grid grid-cols-2 gap-4 border-t border-forest/10 pt-7 sm:grid-cols-3">
            @for (item of highlights; track item.label; let isLast = $last) {
              <div [class.col-span-2]="isLast" [class.sm:col-span-1]="isLast">
                <dt class="text-xs font-medium text-muted uppercase">{{ item.label }}</dt>
                <dd class="mt-1 font-serif text-lg font-bold text-forest">{{ item.value }}</dd>
              </div>
            }
          </dl>
        </div>

        <div class="lg:col-span-5">
          <div class="relative mx-auto max-w-sm lg:max-w-none">
            <div
              class="absolute -inset-3 rounded-3xl bg-gradient-to-br from-sage via-emerald-accent/25 to-forest/15 blur-sm"
              aria-hidden="true"
            ></div>

            <figure
              class="relative overflow-hidden rounded-3xl border border-forest/15 bg-white p-6 shadow-xl shadow-forest/10 sm:p-8"
            >
              <img
                src="/images/profile.jpeg"
                [alt]="
                  'Fotografia profissional de ' +
                  profile.name +
                  ', Professora de Biologia e Educação Musical'
                "
                width="480"
                height="600"
                fetchpriority="high"
                decoding="async"
                class="aspect-4/5 w-full rounded-2xl border border-forest/10 bg-sage-soft object-cover object-center"
              />

              <figcaption
                class="mt-5 flex items-center justify-between gap-3 rounded-xl bg-sage-soft px-4 py-3 text-xs text-forest"
              >
                <span class="font-semibold">Turnos: Matutino • Vespertino • Noturno</span>
                <span class="rounded-md bg-forest px-2 py-0.5 font-semibold text-white">BA</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class HeroComponent {
  protected readonly profile = TEACHER_PROFILE;

  protected readonly highlights: readonly AcademicHighlight[] = [
    { label: 'Graduações', value: '2 Licenciaturas' },
    { label: 'Pós-Graduação', value: '2 Especializações' },
    { label: 'Regência Atual', value: 'Ensino Médio e Técnico' },
  ];
}
