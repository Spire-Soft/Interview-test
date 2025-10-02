import { Component, computed, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableComponent } from '../../shared/ui/table/basic-table';
import { ProjectsService } from '../../services/projects.service';
import { Router } from '@angular/router';
import { CardComponent } from '../../shared/ui/card/basic-card';
import { GetPropPipe } from '../../shared/pipes/get-prop.pipe';
import { UsersService } from '../../services/users.service';
import { TicketService } from '../../services/tickets.service';
import { TicketDto } from '../../models/ticket.dto';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [CommonModule, TableComponent, CardComponent, GetPropPipe],
  template: `
    <!-- Links to routed components -->

    <div class="dashboard-view">
      <div class="dashboard-left">
        <app-card [title]="'Projects'">
          <app-table [headers]="['Actions', 'Name', 'Tickets Assigned']">
            <ng-container *ngFor="let p of projects()">
              <tr>
                <td class="actions">
                  <button
                    class="btn btn-sm btn-primary"
                    (click)="viewProject(p.id)"
                  >
                    View
                  </button>
                </td>
                <td>{{ p | getProp : 'name' }}</td>
                <td>{{ p | getProp : 'ticketIds.length' : 0 }}</td>
              </tr>
            </ng-container>
          </app-table>
        </app-card>

        <app-card title="Users">
          <app-table [headers]="['Actions', 'Name', 'Assigned Tickets Count']">
            <ng-container *ngFor="let u of users()">
              <tr>
                <td class="actions">
                  <button
                    class="btn btn-sm btn-primary"
                    (click)="viewUser(u.id)"
                  >
                    View
                  </button>
                </td>
                <td>{{ u | getProp : 'name' }}</td>
                <td>{{ u | getProp : 'ticketIds.length' : 0 }}</td>
              </tr>
            </ng-container>
          </app-table>
        </app-card>
        <app-card title="Tickets">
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
      </div>
      <div class="dashboard-right">
        <app-card title="totals">
          <div class="totals-top">
            <button type="button" class="btn btn-info">
              Projects <span class="badge badge-light text-shadow fs-4">{{projectsCount()}}</span>
            </button>
          </div>
          <div>
            <button type="button" class="btn btn-secondary">
              Tickets <span class="badge badge-light fs-4">{{ticketsCount()}}</span>
            </button>
          </div>
        </app-card>
      </div>
    </div>
  `,
  styleUrls: ['./dashboard-page.component.scss'],
})
export class DashboardPageComponent {
  private router = inject(Router);

  private projectService = inject(ProjectsService);
  private usersService = inject(UsersService);
  private ticketService = inject(TicketService);

  projects = this.projectService.projects;
  users = this.usersService.users;
  tickets = this.ticketService.tickets;

  projectsCount() {
    return this.projectService.projectsCount();
  }

  ticketsCount() {
    return this.ticketService.ticketsCount();
  }

  viewProject(id: Number) {
    this.router.navigate(['projects', id]);
  }

  viewUser(id: Number) {
    this.router.navigate(['users', id]);
  }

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
}
