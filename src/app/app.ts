import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  readonly copied = signal(false);
  async copyEmail(): Promise<void> {
    try {
      await navigator.clipboard.writeText('hello@doscro.com');
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch {
      // Clipboard can be blocked; the email stays visible to copy by hand
    }
  }
}
