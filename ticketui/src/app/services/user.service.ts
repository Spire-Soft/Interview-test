import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { UserWithAssignments } from '../models/dashboard-data.model';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiService = inject(ApiService);
  private readonly path = '/users';

  getUsersWithTicketCounts(): Observable<UserWithAssignments[]> {
    return this.apiService.get<UserWithAssignments[]>(`${this.path}/with-tickets`);
  }
}
