// projects page component
import { Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectsService } from '../../services/projects.service';
import { CardComponent } from "../../shared/ui/card/basic-card";
import { TableComponent } from "../../shared/ui/table/basic-table";
import { GetPropPipe } from "../../shared/pipes/get-prop.pipe";
import { Router } from '@angular/router';
@Component({
    selector: 'app-projects-page',
    standalone: true,
    imports: [CommonModule, CardComponent, TableComponent, GetPropPipe],
    template: `

    <app-card [title]="'Projects'">
        <app-table [headers]="['Actions', 'Name', 'Tickets Assigned']">

        <ng-container *ngFor="let p of projects()">
          <tr>
            <td class="actions">
              <button class="btn btn-sm btn-primary" (click)="viewProject(p.id)">
                View
              </button>
            </td>
            <td>{{ p | getProp : 'name' }}</td>
            <td>{{ p | getProp : 'ticketIds.length' : 0 }}</td>
          </tr>
        </ng-container>
        </app-table>

    </app-card>
  `,
})
export class ProjectsPageComponent {
    private projectService = inject(ProjectsService);
    private router = inject(Router);
    projects = this.projectService.projects;

    projectsCount() {
        return this.projectService.projectsCount();
    }

    viewProject(id: Number) {
        this.router.navigate(['projects', id ])
    }

}
