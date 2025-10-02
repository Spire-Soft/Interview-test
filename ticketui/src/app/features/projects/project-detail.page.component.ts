import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ProjectsService } from '../../services/projects.service';
import { CardComponent } from '../../shared/ui/card/basic-card';
import { ProjectDto } from '../../models/project.dto';
import { UsersTableComponent } from '../users/user.table.component';
import { TicketsTableComponent } from '../tickets/tickets.table.component';
import { ProjectAssignForm } from './project.assign.form.component';

@Component({
    selector: 'app-project-detail-page',
    standalone: true,
    imports: [
        CommonModule,
        CardComponent,
        UsersTableComponent,
        TicketsTableComponent,
        ProjectAssignForm,
    ],
    template: `
    <app-card>
      <app-project-assign-form
        [projectId]="projectId"
        (projectAssigned)="loadProject()"
      ></app-project-assign-form>
    </app-card>
    <app-card [title]="'Project Details'">
      <div *ngIf="project">
        <p>Name: {{ project.name }}</p>
      </div>
    </app-card>

    <app-card [title]="'Assigned Users'">
      <div *ngIf="project">
        <app-user-table [userIds]="project.userIds"></app-user-table>
      </div>
    </app-card>

    <app-card [title]="'Project Tickets'">
      <div *ngIf="project">
        <app-tickets-table [ticketIds]="project.ticketIds"></app-tickets-table>
      </div>
    </app-card>
  `,
})
export class ProjectDetailPageComponent {
    private usersService = inject(ProjectsService);
    private route = inject(ActivatedRoute);
    project: ProjectDto | undefined;
    projectId = Number(this.route.snapshot.paramMap.get('id'));

    constructor() { 
        this.projectId = Number(this.route.snapshot.paramMap.get('id'));
        this.loadProject();
    }

    loadProject() {
        this.usersService.getProject(this.projectId).subscribe((project) => {
            this.project = project;
        });
    }
}
