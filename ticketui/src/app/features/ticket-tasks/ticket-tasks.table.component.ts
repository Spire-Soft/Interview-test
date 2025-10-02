// tickets table component
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableComponent } from '../../shared/ui/table/basic-table';
import { Router, RouterModule } from '@angular/router';
import { TicketTasksService } from '../../services/ticket-tasks.service';
import { TicketService } from '../../services/tickets.service';

@Component({
    selector: 'app-ticket-tasks-table',
    standalone: true,
    imports: [CommonModule, TableComponent, RouterModule],
    template: `
    <app-table [headers]="['Actions', 'Description', 'Ticket']">
      <tr *ngFor="let row of ticketTaskRows">
        <td class="actions">
          <button
            (click)="viewTicketTask(row.id)"
            class="btn btn-sm btn-primary"
          >
            View
          </button>
        </td>
        <td>{{ row.taskDescription }}</td>
        <td>{{ row.ticketDescription }}</td>
      </tr>
    </app-table>
  `,
})
export class TicketTasksTableComponent {
    private ticketTasksService = inject(TicketTasksService);
    private ticketService = inject(TicketService);
    private router = inject(Router);

    @Input() public ticketTaskIds?: number[] = [];

    ticketTasks = this.ticketTasksService.ticketTasks;
    tickets = this.ticketService.tickets;

    viewTicketTask(id: number) {
        this.router.navigate(['/ticket-tasks', id]);
    }

    get ticketTaskRows() {
        return (
            this.ticketTaskIds?.map((id) => {
                const task = this.ticketTasks()?.find((t) => t.id === id);
                const ticket = this.tickets()?.find((tk) => tk.id === task?.ticketId);

                return {
                    id,
                    taskDescription: task?.description ?? '(no task)',
                    ticketDescription: ticket?.description ?? '(no ticket)',
                };
            }) ?? []
        );
    }
}
