import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserWithAssignments } from '../../../models/dashboard-data.model';

@Component({
  selector: 'app-user-tickets-table',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-tickets-table.component.html',
  styleUrl: './user-tickets-table.component.scss'
})
export class UserTicketsTableComponent {
  @Input({ required: true }) usersWithTicketCounts!: UserWithAssignments[];
}