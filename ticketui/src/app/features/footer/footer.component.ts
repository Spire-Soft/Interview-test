// Footer component for the application
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <footer class="app-footer">
      <p>&copy; 2025 My Ticketing System</p>
    </footer>
  `,
  styles: [`
    .app-footer { background: #f8f9fa; padding: 1rem; text-align: center; }
  `]
})
export class FooterComponent {}
