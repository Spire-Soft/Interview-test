// projects service

import { HttpClient } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { computed, inject } from '@angular/core';
import { ProjectDto } from '../models/project.dto';
import { ProjectAssignDto } from '../models/Requests/project.assign.dto';
import { environment } from '../../environments/environment';


@Injectable({ providedIn: 'root' })
export class ProjectsService {
   private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/projects`

    private _projects = signal<ProjectDto[]>([]);
    projects = this._projects.asReadonly();

    projectsCount = computed(() => this._projects().length);

    constructor() {
        this.loadProjects();
    }

    loadProjects() {
        this.http
            .get<ProjectDto[]>(this.apiUrl)
            .subscribe((projects) => this._projects.set(projects));
    }
    getProject(id: number) {
        return this.http.get<ProjectDto>(`${this.apiUrl}/${id}`);
    }

    assignUser(request: ProjectAssignDto) {
        return this.http.post(`${this.apiUrl}/${request.projectId}/assign/${request.userId}`, null)
    }
} 