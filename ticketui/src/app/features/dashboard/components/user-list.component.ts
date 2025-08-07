import { Component, Input } from '@angular/core';
import { UserWithAssignments } from '../../../models/dashboard-data.model';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.scss'
})
export class UserListComponent {
  @Input({ required: true }) users!: UserWithAssignments[];
}
