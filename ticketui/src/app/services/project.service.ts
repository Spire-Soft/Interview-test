import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Project } from '../models/project.model';

@Injectable({
  providedIn: 'root'
})
export class ProjectService {

  private apiService = inject(ApiService);
  private readonly path = '/projects';

  getAllProjects(): Observable<Project[]> {
    return this.apiService.get<Project[]>(this.path);
  }

  getProjectById(id: number): Observable<Project> {
    return this.apiService.get<Project>(`${this.path}/${id}`);
  }
}