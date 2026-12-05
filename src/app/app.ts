import { ChangeDetectionStrategy, Component } from '@angular/core';
import { AboutComponent } from './components/about/about.component';
import { CompetenciesComponent } from './components/competencies/competencies.component';
import { ContactFooterComponent } from './components/contact-footer/contact-footer.component';
import { CredentialsComponent } from './components/credentials/credentials.component';
import { ExperienceComponent } from './components/experience/experience.component';
import { HeroComponent } from './components/hero/hero.component';
import { NavbarComponent } from './components/navbar/navbar.component';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    CredentialsComponent,
    CompetenciesComponent,
    ExperienceComponent,
    ContactFooterComponent,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
