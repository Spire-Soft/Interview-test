import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TicketTasksService } from '../../services/ticket-tasks.service';
import { CardComponent } from '../../shared/ui/card/basic-card';
import { TableComponent } from '../../shared/ui/table/basic-table';
import { GetPropPipe } from '../../shared/pipes/get-prop.pipe';
import { Router } from '@angular/router';
import { TicketService } from '../../services/tickets.service';
import { AddTicketTaskFormComponent } from './ticket-task.create.form.component';
import { UsersService } from '../../services/users.service';
@Component({
    selector: 'app-ticket-tasks-page',
    standalone: true,
    imports: [
        CommonModule,
        CardComponent,
        TableComponent,
        GetPropPipe,
        AddTicketTaskFormComponent,
    ],
    template: `
    <app-card>
      <app-add-ticket-task-form (ticketTaskCreated)="onTicketTaskCreated()"></app-add-ticket-task-form>
    </app-card>

    <app-card>
      <app-table
        [headers]="['Actions', 'Name', 'Ticket', 'Assigned']"
      >
        <ng-container *ngFor="let ticketTask of ticketTasks()">
          <tr>
            <td class="actions">
              <button
                class="btn btn-sm btn-primary"
                (click)="viewTicketTask(ticketTask.id)"
              >
                View
              </button>
            </td>
            <td>{{ ticketTask | getProp : 'description' }}</td>
            <td>{{ getTicketById(ticketTask.ticketId)?.description }}</td>
            <td>{{ getUsersById(ticketTask.userId)?.name || "Not Assigned" }}</td>
          </tr>
        </ng-container>
      </app-table>
    </app-card>
  `,
})
export class TicketTasksPageComponent {
    private ticketTasksService = inject(TicketTasksService);
    private ticketService = inject(TicketService);
    private usersService = inject(UsersService)
    private router = inject(Router);
    ticketTasks = this.ticketTasksService.ticketTasks;
    tickets = this.ticketService.tickets;
    users = this.usersService.users;

    onTicketTaskCreated() {
        this.ticketTasksService.loadTicketTasks();
    }

    getTicketById(id: Number | undefined) {
        if (id === undefined) return null;
        return this.tickets()?.find((ticket) => ticket.id === id);
    }

    getUsersById(id: Number | undefined) {
        if (id === undefined) return null;
        return this.users()?.find((user) => user.id === id)
    }

    viewTicketTask(id: Number | undefined) {
        this.router.navigate(['ticket-tasks', id]);
    }
}
