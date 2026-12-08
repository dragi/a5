import { Component, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { filter, skip } from 'rxjs';
import { Header } from './components/header/header';
import { Footer } from './components/footer/footer';
import { AnnouncerService } from './services/announcer.service';

@Component({
  imports: [RouterOutlet, Header, Footer],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected announcer = inject(AnnouncerService);
  private router = inject(Router);

  constructor() {
    // after every page change (not the first load), move focus to the new page's content
    // so keyboard and screen reader users start at the top of the new page
    this.router.events
      .pipe(filter((e) => e instanceof NavigationEnd), skip(1))
      .subscribe(() => this.focusMain());
  }

  skipToMain(event: Event) {
    event.preventDefault();
    this.focusMain();
  }

  private focusMain() {
    document.getElementById('main')?.focus({ preventScroll: true });
  }
}