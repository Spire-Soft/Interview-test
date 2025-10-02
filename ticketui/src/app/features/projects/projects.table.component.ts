// projects table component
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectsService } from '../../services/projects.service';
import { TableComponent } from '../../shared/ui/table/basic-table';
import { Router, RouterModule } from '@angular/router';

@Component({
    selector: 'app-projects-table',
    standalone: true,
    imports: [CommonModule, TableComponent, RouterModule],
    template: `
    <app-table [headers]="['Actions', 'Name']">
      <tr *ngFor="let projectId of projectIds">
        <td class=" actions">
          <button
            (click)="viewProject(projectId)"
            class="btn btn-sm btn-primary"
          >
            View
          </button>
        </td>
        <td>{{ getProjectById(projectId)?.name }}</td>
      </tr>
    </app-table>
  `,
})
export class ProjectsTableComponent {
    private projectService = inject(ProjectsService);
    private router = inject(Router);
    projects = this.projectService.projects;
    @Input() public projectIds?: number[] = [];

    getProjectById(id: number) {
        return this.projects().find((project) => project.id === id);
    }

    viewProject(id: number) {
        this.router.navigate(['/projects', id]);
    }
}
