// projects table component
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableComponent } from '../../shared/ui/table/basic-table';
import { Router, RouterModule } from '@angular/router';
import { UsersService } from '../../services/users.service';

@Component({
    selector: 'app-user-table',
    standalone: true,
    imports: [CommonModule, TableComponent, RouterModule],
    template: `
    <app-table [headers]="['Actions', 'Name']">
      <tr *ngFor="let userId of userIds">
        <td class="actions">
          <button (click)="viewUser(userId)" class="btn btn-sm btn-primary">
            View
          </button>
        </td>
        <td>{{ getUserById(userId)?.name }}</td>
      </tr>
    </app-table>
  `,
})
export class UsersTableComponent {
    private userService = inject(UsersService);
    private router = inject(Router);
    users = this.userService.users;
    @Input() public userIds?: number[] = [];

    getUserById(id: number) {
        if (!id) return undefined;
        return this.users().find((user) => user.id === id);
    }

    viewUser(id: number) {
        this.router.navigate(['/users', id]);
    }
}
