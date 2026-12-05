import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TEACHER_PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-about',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="sobre" class="border-t border-forest/10 bg-white py-16 sm:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div class="lg:col-span-5">
            <span
              class="inline-block rounded-full bg-sage px-3 py-1 text-xs font-semibold tracking-wide text-forest uppercase"
            >
              Sobre &amp; Propósito Docente
            </span>
            <h2 class="mt-3 font-serif text-3xl font-bold tracking-tight text-forest sm:text-4xl">
              Rigor científico e sensibilidade interdisciplinar na sala de aula
            </h2>

            <div
              class="cursor-pointer mt-6 rounded-2xl border-l-4 border-emerald-accent bg-sage-soft p-5"
            >
              <h3 class="font-serif text-sm font-bold tracking-wide text-forest uppercase">
                Objetivo Profissional
              </h3>
              <p class="mt-2 text-sm leading-relaxed text-ink">
                {{ profile.objective }}
              </p>
            </div>
          </div>

          <div class="space-y-6 lg:col-span-7">
            <div class="space-y-4 text-base leading-relaxed text-muted">
              @for (paragraph of profile.bioParagraphs; track $index) {
                <p>{{ paragraph }}</p>
              }
            </div>

            <div class="grid gap-4 pt-2 sm:grid-cols-2">
              @for (item of profile.differentials; track item.title) {
                <article
                  class="cursor-pointer rounded-2xl border border-forest/10 bg-ivory p-5 transition-colors hover:border-emerald-accent/60"
                >
                  <div class="flex items-center gap-3">
                    <span
                      class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sage text-forest"
                      aria-hidden="true"
                    >
                      @switch (item.icon) {
                        @case ('degrees') {
                          <svg
                            class="h-5 w-5 "
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.8"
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
                        }
                        @case ('bncc') {
                          <svg
                            class="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.8"
                          >
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"
                            />
                          </svg>
                        }
                        @case ('equity') {
                          <svg
                            class="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.8"
                          >
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
                            />
                            <circle cx="9" cy="7" r="4" />
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"
                            />
                          </svg>
                        }
                        @case ('tech') {
                          <svg
                            class="h-5 w-5"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.8"
                          >
                            <rect x="3" y="4" width="18" height="12" rx="2" />
                            <path
                              stroke-linecap="round"
                              stroke-linejoin="round"
                              d="M8 20h8M12 16v4"
                            />
                          </svg>
                        }
                      }
                    </span>
                    <h3 class="font-serif text-base font-bold text-forest">{{ item.title }}</h3>
                  </div>
                  <p class="mt-3 text-sm leading-relaxed text-muted">
                    {{ item.description }}
                  </p>
                </article>
              }
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AboutComponent {
  protected readonly profile = TEACHER_PROFILE;
}
