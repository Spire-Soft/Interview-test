import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { DashboardStats } from '../models/dashboard-stats.model';

@Injectable({
  providedIn: 'root',
})
export class DashboardService {
  private apiService = inject(ApiService);
  private readonly path = '/dashboard';

  /**
   * Fetches the dashboard statistics from the API.
   * @returns An Observable of the dashboard stats.
   */
  getDashboardStats(): Observable<DashboardStats> {
    return this.apiService.get<DashboardStats>(`${this.path}/stats`);
  }
}