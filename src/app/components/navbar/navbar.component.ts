import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { CURRICULUM_DOCUMENT } from '../../data/credentials.data';
import { TEACHER_PROFILE } from '../../data/portfolio.data';

interface NavLink {
  label: string;
  href: string;
}

@Component({
  selector: 'app-navbar',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <a
      href="#conteudo-principal"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
    >
      Ir para o conteúdo principal
    </a>

    <header
      class="fixed inset-x-0 top-0 z-50 border-b border-forest/10 bg-ivory/90 backdrop-blur-md transition-colors"
    >
      <div class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#inicio"
          class="group flex items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
          [attr.aria-label]="profile.name + ' — Início'"
        >
          <span
            class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-forest text-sage shadow-sm transition-transform duration-200 group-hover:scale-105"
            aria-hidden="true"
          >
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 21c-4-4-7-7.5-7-12a7 7 0 0 1 14 0c0 4.5-3 8-7 12Z"
              />
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 21V9m0 5 3-2.5M12 12 9 9.5" />
            </svg>
          </span>
          <span class="flex flex-col">
            <span class="font-serif text-base font-bold leading-tight text-forest sm:text-lg">
              {{ profile.shortName }}
            </span>
            <span class="text-[11px] font-medium tracking-wide text-muted uppercase">
              Biologia • Ciências • Música
            </span>
          </span>
        </a>

        <nav class="hidden items-center gap-6 lg:flex" aria-label="Navegação principal">
          @for (item of navLinks; track item.href) {
            <a
              [href]="item.href"
              class="text-sm font-medium text-ink/85 transition-colors hover:text-forest focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
            >
              {{ item.label }}
            </a>
          }
        </nav>

        <div class="flex items-center gap-2.5">
          <button
            type="button"
            (click)="toggleMenu()"
            class="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-forest/15 bg-white text-forest transition-colors hover:bg-sage-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest lg:hidden"
            [attr.aria-expanded]="isMenuOpen()"
            aria-controls="mobile-navigation"
            [attr.aria-label]="isMenuOpen() ? 'Fechar menu de navegação' : 'Abrir menu de navegação'"
          >
            @if (isMenuOpen()) {
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            } @else {
              <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            }
          </button>
        </div>
      </div>

      @if (isMenuOpen()) {
        <nav
          id="mobile-navigation"
          aria-label="Navegação móvel"
          class="border-t border-forest/10 bg-ivory px-4 pt-3 pb-5 shadow-lg lg:hidden"
        >
          <ul class="flex flex-col gap-1">
            @for (item of navLinks; track item.href) {
              <li>
                <a
                  [href]="item.href"
                  (click)="closeMenu()"
                  class="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-sage-soft hover:text-forest"
                >
                  {{ item.label }}
                </a>
              </li>
            }
          </ul>
        </nav>
      }
    </header>
  `,
})
export class NavbarComponent {
  protected readonly profile = TEACHER_PROFILE;
  protected readonly curriculum = CURRICULUM_DOCUMENT;
  protected readonly isMenuOpen = signal(false);

  protected readonly navLinks: NavLink[] = [
    { label: 'Sobre', href: '#sobre' },
    { label: 'Formação & Diplomas', href: '#formacao' },
    { label: 'Competências', href: '#competencias' },
    { label: 'Experiência', href: '#experiencia' },
    { label: 'Contato', href: '#contato' },
  ];

  protected toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  protected closeMenu(): void {
    this.isMenuOpen.set(false);
  }
}
