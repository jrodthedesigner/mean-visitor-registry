import { Component } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    standalone: false
})
export class AppComponent {
  title = 'My First MEAN Stack App';

  constructor(private http: HttpClient) {}

  resetDemo(): void {
    const ok = confirm('Reset the demo to its default sample visitors? This clears all current data.');
    if (!ok) return;
    this.http.post('/api/reset', {}).subscribe({
      next: () => window.location.reload(),
      error: () => alert('Reset failed. Please try again in a moment.')
    });
  }
}
