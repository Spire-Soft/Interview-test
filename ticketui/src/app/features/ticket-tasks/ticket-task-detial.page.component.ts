import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { TicketTasksService } from '../../services/ticket-tasks.service';
import { GetPropPipe } from '../../shared/pipes/get-prop.pipe';
import { TicketTaskDto } from '../../models/ticket-task.dto';
import { CardComponent } from '../../shared/ui/card/basic-card';
import { UsersTableComponent } from '../users/user.table.component';
import { TicketsTableComponent } from '../tickets/tickets.table.component';
import { TicketTaskAssignForm } from './ticket-task.assign.form.component';

@Component({
    selector: 'app-ticket-task-detail-page',
    standalone: true,
    imports: [
        CommonModule,
        CardComponent,
        UsersTableComponent,
        TicketsTableComponent,
        TicketTaskAssignForm,
    ],
    template: `
    <app-card>
      <app-ticket-task-assign-form
        [ticketTaskId]="ticketTaskId"
        (ticketTaskAssigned)="loadTicketTask()"
      ></app-ticket-task-assign-form>
    </app-card>
    <app-card [title]="'Project Details'">
      <div *ngIf="ticketTask">
        <p>Name: {{ ticketTask.description }}</p>
      </div>
    </app-card>

    <app-card [title]="'Assigned Users'">
      <div *ngIf="ticketTask">
        <app-user-table [userIds]="[ticketTask.userId!]"></app-user-table>
      </div>
    </app-card>

    <app-card [title]="'Project Tickets'">
      <div *ngIf="ticketTask">
        <app-tickets-table
          [ticketIds]="[ticketTask.ticketId]"
        ></app-tickets-table>
      </div>
    </app-card>
  `,
})
export class TicketTaskDetailPageComponent {
    private ticketTasksService = inject(TicketTasksService);
    private route = inject(ActivatedRoute);
    ticketTask: TicketTaskDto | undefined;
    ticketTaskId = Number(this.route.snapshot.paramMap.get('id'));

    constructor() {
        const ticketTaskId = Number(this.route.snapshot.paramMap.get('id'));
        this.loadTicketTask()
    }

    loadTicketTask() {
        this.ticketTasksService
            .getTicketTaskById(this.ticketTaskId)
            .subscribe((ticketTask) => {
                this.ticketTask = ticketTask;
            });
    }
}
