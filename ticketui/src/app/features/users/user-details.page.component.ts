import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { UsersService } from '../../services/users.service';
import { CardComponent } from '../../shared/ui/card/basic-card';
import { GetPropPipe } from '../../shared/pipes/get-prop.pipe';
import { ProjectsTableComponent } from "../projects/projects.table.component";
import { UserDto } from '../../models/user.dto';
import { TicketsTableComponent } from '../tickets/tickets.table.component';
import { TicketTasksTableComponent } from "../ticket-tasks/ticket-tasks.table.component";
@Component({
    selector: 'app-user-details-page',
    standalone: true,
    imports: [CommonModule, CardComponent, GetPropPipe, ProjectsTableComponent, TicketsTableComponent, TicketTasksTableComponent],
    template: `
    <app-card [title]="'User Details'">
      <div *ngIf="user">
        <p>Name: {{ user | getProp: 'name' }}</p>
      </div>
    </app-card> 

    <app-card [title]="'Assigned Projects for ' + (user?.name || '')">
        <div *ngIf="user">
            <app-projects-table [projectIds]="user.projectIds"></app-projects-table>
        </div>
    </app-card>

    <app-card [title]="'Assigned Tickets for ' + (user?.name || '')">
        <div *ngIf="user">
            <app-tickets-table [ticketIds]="user.ticketIds"></app-tickets-table>
        </div>
    </app-card>

    <app-card [title]="'Assigned Ticket Tasks for ' + (user?.name || '')">
        <div *ngIf="user">
            <app-ticket-tasks-table [ticketTaskIds]="user.ticketTaskIds"></app-ticket-tasks-table>
        </div>
    </app-card>

  `,
})
export class UserDetailsPageComponent {
  private usersService = inject(UsersService);
  private route = inject(ActivatedRoute);
  user: UserDto | undefined;

  public projectId = this.route.snapshot.paramMap.get('id');

  constructor() {
    const userId = Number(this.route.snapshot.paramMap.get('id'));
    this.usersService.getUserById(userId).subscribe(user => {
      this.user = user;
    });
  }
}

