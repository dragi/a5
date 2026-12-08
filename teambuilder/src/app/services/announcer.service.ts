import { Injectable, signal } from '@angular/core';

// Text placed in a hidden aria-live region is read aloud by screen readers.
@Injectable({
  providedIn: 'root'
})
export class AnnouncerService {
  message = signal('');

  announce(text: string) {
    // clear first so the same message twice in a row is still read
    this.message.set('');
    setTimeout(() => this.message.set(text), 50);
  }
}