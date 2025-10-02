import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { TicketService } from '../../services/tickets.service';
import { TicketDto } from '../../models/ticket.dto';
import { GetPropPipe } from '../../shared/pipes/get-prop.pipe';
import { CardComponent } from '../../shared/ui/card/basic-card';
import { ProjectsTableComponent } from "../projects/projects.table.component";
import { TicketTasksTableComponent } from '../ticket-tasks/ticket-tasks.table.component';
import { UsersTableComponent } from "../users/user.table.component";
import { TicketAssignForm } from "./ticket.assign.form.component";

@Component({
  selector: 'app-ticket-details-page',
  standalone: true,
  imports: [CommonModule, GetPropPipe, CardComponent, RouterModule, TicketTasksTableComponent, ProjectsTableComponent, UsersTableComponent, TicketAssignForm],
  template: `
    <app-card [title]="'Ticket Details'">
      <div *ngIf="ticket">
        <p>Description: {{ ticket | getProp: 'description' }}</p>
      </div>
    </app-card>

    <app-card>
        <app-ticket-assign-form [ticketId]="ticketId" (ticketAssigned)="loadTicket()"></app-ticket-assign-form>
    </app-card>

    <app-card [title]="'Assigned User'">
        <div *ngIf="ticket">
            <app-user-table [userIds]="getArrayFromId(ticket.assignedUserId)"></app-user-table>
        </div>
    </app-card>

    <app-card [title]="'Related Projects'">
        <div *ngIf="ticket">
            <app-projects-table [projectIds]="getArrayFromId(ticket.projectId)"></app-projects-table>
        </div>
    </app-card>



    <app-card [title]="'Related Tickets Tasks'">
      <div *ngIf="ticket">
        <app-ticket-tasks-table [ticketTaskIds]="ticket.ticketTaskIds"></app-ticket-tasks-table>
      </div>
    </app-card>
  `,
})
export class TicketDetailsPageComponent {
  private ticketService = inject(TicketService);
  private route = inject(ActivatedRoute);
  ticket: TicketDto | undefined;
  ticketId!:number;

  constructor() {
    this.ticketId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadTicket();

  }

  loadTicket(){
    this.ticketService.getTicketById(this.ticketId).subscribe(ticket => {
      this.ticket = ticket;
    });
  }

  getArrayFromId(id: number | undefined): number[] {
    console.log('id', id)
    return id ? [id] : [];
  }
}
