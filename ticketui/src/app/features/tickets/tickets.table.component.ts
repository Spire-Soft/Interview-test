// tickets table component
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableComponent } from '../../shared/ui/table/basic-table';
import { Router, RouterModule } from '@angular/router';
import { TicketService } from '../../services/tickets.service';
import { ProjectsService } from '../../services/projects.service';

@Component({
  selector: 'app-tickets-table',
  standalone: true,
  imports: [CommonModule, TableComponent, RouterModule],
  template: `
    <app-table [headers]="['Actions','Name', 'Project' ]">
      <tr *ngFor="let row of ticketRows">
         <td class="actions">
          <button (click)="viewTicket(row.id)" class="btn btn-sm btn-primary">
            View
          </button>
        </td>
        <td>{{ row.ticketDescription }}</td>
        <td>{{ row.projectDescription }}</td>
       
      </tr>
    </app-table>
  `,
})
export class TicketsTableComponent {
  private ticketService = inject(TicketService);
  private projectService = inject(ProjectsService);
  private router = inject(Router);
  @Input() public ticketIds?: number[] = [];

  tickets = this.ticketService.tickets;
  projects = this.projectService.projects;

  viewTicket(id: number) {
    this.router.navigate(['/tickets', id]);
  }

  get ticketRows() {
    return (
         this.ticketIds?.map((id) => {
            const ticket = this.tickets()?.find( (t) => t.id === id);
            const project = this.projects()?.find((p)=> p.id === ticket?.projectId);

            return {
                id,
                ticketDescription: ticket?.description ?? 'not assigned',
                projectDescription: project?.name ?? 'not assigned'
            }
        })
    )
  }
}
