import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CREDENTIALS, CURRICULUM_DOCUMENT } from '../../data/credentials.data';
import { TEACHER_PROFILE } from '../../data/portfolio.data';

@Component({
  selector: 'app-contact-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contato" class="border-t border-forest/10 bg-forest py-16 text-white sm:py-24">
      <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div class="lg:col-span-7">
            <span
              class="inline-block rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-sage uppercase"
            >
              Contato Direto
            </span>
            <h2 class="mt-3 font-serif text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Pronta para somar ao projeto pedagógico da sua instituição
            </h2>
            <p class="mt-4 max-w-2xl text-base leading-relaxed text-sage/90">
              Entre em contato para agendar entrevista, solicitar apresentação presencial dos
              documentos comprobatórios ou conversar sobre projetos em Biologia, Ciências da
              Natureza, Educação Ambiental e Educação Musical.
            </p>

            <div class="mt-8 flex flex-wrap gap-3.5">
              <a
                [href]="profile.whatsappUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-accent px-6 py-3.5 text-sm font-bold text-forest-dark shadow-lg transition-all hover:-translate-y-0.5 hover:bg-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
                    d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z"
                  />
                </svg>
                <span>Conversar no WhatsApp • {{ profile.phoneDisplay }}</span>
              </a>

              <a
                [href]="curriculum.pdfPath"
                [attr.download]="curriculum.downloadFilename"
                class="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xs transition-all hover:-translate-y-0.5 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
                <span>Baixar Currículo (PDF)</span>
              </a>
            </div>
          </div>

          <div class="lg:col-span-5">
            <div
              class="space-y-4 rounded-3xl border border-white/15 bg-forest-dark/60 p-6 backdrop-blur-xs sm:p-8"
            >
              <div>
                <p class="text-xs font-semibold tracking-wider text-emerald-accent uppercase">
                  E-mail Profissional
                </p>
                <div class="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                  <a
                    [href]="'mailto:' + profile.email"
                    class="text-base font-semibold text-white underline-offset-4 hover:underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {{ profile.email }}
                  </a>
                  <button
                    type="button"
                    (click)="copyEmail()"
                    class="cursor-pointer rounded-lg border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-sage transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {{ emailCopied() ? 'Copiado!' : 'Copiar e-mail' }}
                  </button>
                </div>
              </div>

              <div class="border-t border-white/10 pt-4">
                <p class="text-xs font-semibold tracking-wider text-emerald-accent uppercase">
                  Telefone / WhatsApp
                </p>
                <p class="mt-1 text-base font-semibold text-white">
                  {{ profile.phoneDisplay }}
                </p>
              </div>

              <div class="border-t border-white/10 pt-4">
                <p class="text-xs font-semibold tracking-wider text-emerald-accent uppercase">
                  Localização e Turnos
                </p>
                <p class="mt-1 text-sm font-medium text-white">
                  {{ profile.location }} — {{ profile.postalCode }}
                </p>
                <p class="mt-1 text-xs leading-relaxed text-sage/85">
                  {{ profile.availability }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <footer class="border-t border-white/10 bg-forest-dark py-8 text-xs text-sage/80">
      <div
        class="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8"
      >
        <p>© {{ currentYear }} {{ profile.name }}. Portfólio docente — Ribeira do Pombal, Bahia.</p>

        <nav aria-label="Links rápidos de documentos" class="flex flex-wrap gap-x-5 gap-y-2">
          <a
            [href]="curriculum.pdfPath"
            [attr.download]="curriculum.downloadFilename"
            class="transition-colors hover:text-white"
          >
            Currículo (PDF)
          </a>
          @for (item of downloadableCredentials; track item.id) {
            <a
              [href]="item.pdfPath"
              [attr.download]="item.downloadFilename"
              class="transition-colors hover:text-white"
            >
              {{ shortCredentialLabel(item.id) }}
            </a>
          }
        </nav>
      </div>
    </footer>
  `,
})
export class ContactFooterComponent {
  protected readonly profile = TEACHER_PROFILE;
  protected readonly curriculum = CURRICULUM_DOCUMENT;
  protected readonly downloadableCredentials = CREDENTIALS.filter((item) =>
    Boolean(item.pdfPath && item.downloadFilename),
  );
  protected readonly currentYear = 2026;
  protected readonly emailCopied = signal(false);

  protected async copyEmail(): Promise<void> {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      await navigator.clipboard.writeText(this.profile.email);
      this.emailCopied.set(true);
      setTimeout(() => this.emailCopied.set(false), 2500);
    }
  }

  protected shortCredentialLabel(id: string): string {
    switch (id) {
      case 'uniages-biologia':
        return 'Diploma Biologia (PDF)';
      case 'etep-musica':
        return 'Certificado Música (PDF)';
      case 'fbb-politicas-publicas':
        return 'Pós Políticas Públicas (PDF)';
      case 'ebt-instrutor-transito':
        return 'Certificado Instrutor (PDF)';
      default:
        return 'Documento (PDF)';
    }
  }
}
