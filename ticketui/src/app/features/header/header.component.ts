// Header component for the application
import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <nav class="navbar navbar-expand-lg navbar-light bg-light">
  
      <button
        class="navbar-toggler"
        type="button"
        data-toggle="collapse"
        data-target="#navbarNav"
        aria-controls="navbarNav"
        aria-expanded="false"
        aria-label="Toggle navigation"
      ></button>
      <div class="" id="navbarNav">
        <ul class="navbar-nav">
          <li class="nav-item ">
            <a routerLink="/">Dashboard</a>
          </li>
          <li class="nav-item ">
            <a routerLink="/users">Users</a>
          </li>
          <li class="nav-item">
            <a routerLink="/projects">Projects</a>
          </li>
          <li class="nav-item">
            <a routerLink="/tickets">Tickets</a>
          </li>
          <li class="nav-item">
            <a routerLink="/ticket-tasks">Ticket Tasks</a>
          </li>
        </ul>
      </div>
    </nav>
  `,
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {}
