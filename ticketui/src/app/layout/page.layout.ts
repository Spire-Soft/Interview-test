import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { CommonModule } from '@angular/common';
import { HeaderComponent } from '../features/header/header.component';
import { FooterComponent } from '../features/footer/footer.component';

@Component({
  selector: 'app-page-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, HeaderComponent, FooterComponent],
  template: `
    <div class="app-container d-flex flex-column">
      <app-header></app-header>

      <div class="flex-grow-1 d-flex">
        <main class="content-area flex-grow-1 p-4">
          <router-outlet></router-outlet>
        </main>
      </div>

      <app-footer></app-footer>
    </div>
  `,
  styles: [`
    html, body {
      height: 100%;
      margin: 0;
      overflow: hidden; 
    }

    .app-container {
      height: 100vh;
      display: flex;
      flex-direction: column;
    }

    .flex-grow-1 {
      min-height: 0;
    }

    .content-area {
      flex: 1;
      overflow-y: auto; 
    }
  `]
})
export class PageLayoutComponent {}

