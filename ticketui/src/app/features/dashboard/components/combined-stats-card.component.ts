import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-combined-stats-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './combined-stats-card.component.html',
  styleUrl: './combined-stats-card.component.scss'
})
export class CombinedStatsCardComponent {
  @Input() totalProjects: number = 0;
  @Input() totalTickets: number = 0;
}