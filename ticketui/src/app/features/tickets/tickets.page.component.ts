import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TicketService } from '../../services/tickets.service';
import { CardComponent } from '../../shared/ui/card/basic-card';
import { TableComponent } from '../../shared/ui/table/basic-table';
import { GetPropPipe } from '../../shared/pipes/get-prop.pipe';
import { Router } from '@angular/router';
import { TicketDto } from '../../models/ticket.dto';
import { ProjectsService } from '../../services/projects.service';
import { UsersService } from '../../services/users.service';
import { TicketFormComponent } from "./ticket.create.form.component";

@Component({
    selector: 'app-tickets-page',
    standalone: true,
    imports: [CommonModule, CardComponent, TableComponent, GetPropPipe, TicketFormComponent],
    template: `
    <app-card>
      <app-table
        [headers]="['Actions', 'Name', 'Project', 'Tasks', 'Assigned']"
      >
        <ng-container *ngFor="let ticket of tickets()">
          <tr>
            <td class="actions">
              <button
                class="btn btn-sm btn-primary"
                (click)="viewTicket(ticket)"
              >
                View
              </button>
            </td>
            <td>{{ ticket | getProp : 'description' }}</td>
            <td>{{ getProjectsById(ticket.projectId)?.name }}</td>
            <td>{{ ticket | getProp : 'ticketTaskIds.length' : 0 }}</td>
            <td>{{ getUserById(ticket.assignedUserId)?.name }}</td>
          </tr>
        </ng-container>
      </app-table>
    </app-card>

    <app-ticket-form
      (ticketCreated)="onTicketCreated($event)"
    ></app-ticket-form>
  `,
})
export class TicketsPageComponent {
    private ticketService = inject(TicketService);
    private projectsService = inject(ProjectsService);
    private userService = inject(UsersService);
    private router = inject(Router);

    tickets = this.ticketService.tickets;
    projects = this.projectsService.projects;
    users = this.userService.users;
    ticketsCount = this.ticketService.ticketsCount;

    getProjectsById(id: Number) {
        return this.projects()?.find((p) => p.id === id);
    }

    viewTicket(ticket: TicketDto) {
        this.router.navigate(['tickets', ticket.id]);
    }

    getUserById(id: Number | undefined) {
        if (!id) return null;
        return this.users()?.find((user) => user.id === id);
    }

    onTicketCreated(ticket: any) {
        this.ticketService.loadTickets()
    }
}
