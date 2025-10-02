import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UsersService } from '../../services/users.service';
import { TableComponent } from '../../shared/ui/table/basic-table';
import { GetPropPipe } from '../../shared/pipes/get-prop.pipe';
import { CardComponent } from '../../shared/ui/card/basic-card';
import { Router, RouterModule } from '@angular/router';


@Component({
    selector: 'app-users-page',
    standalone: true,
    imports: [
        CommonModule,
        TableComponent,
        GetPropPipe,
        CardComponent,
        RouterModule,
    ],
    template: `
    <app-card title="Users">
      <app-table [headers]="['Actions', 'Name', 'Assigned Tickets Count']">
        <ng-container *ngFor="let u of users()">
          <tr>
            <td class="actions">
              <button class="btn btn-sm btn-primary" (click)="viewUser(u)">
                View
              </button>
            </td>
            <td>{{ u | getProp : 'name' }}</td>
            <td>{{ u | getProp : 'ticketIds.length' : 0 }}</td>
          </tr>
        </ng-container>
      </app-table>
    </app-card>
  `,
    styleUrls: [],
})
export class UsersPageComponent {
    private usersService = inject(UsersService);
    private router = inject(Router);
    users = this.usersService.users;

    usersCount() {
        return this.usersService.usersCount();
    }

    onEdit(user: any) {
        alert(`Edit user: ${user.name}`);
    }

    onDelete(user: any) {
        alert(`Delete user: ${user.name}`);
    }
    viewUser(user: any) {
        this.router.navigate(['/users', user.id]);
    }
}
