// src/app/shared/ui/card/card.component.ts
import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="card mb-2 shadow-sm">
      <div class="card-header" *ngIf="title">
        <h6 class="mb-0">{{ title | uppercase}}</h6>
      </div>
      <div class="card-body">
        <ng-content></ng-content>
      </div>
    </div>
  `
})
export class CardComponent {
  @Input() title = '';
}

