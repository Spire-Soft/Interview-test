import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { DashboardService } from '../../services/dashboard.service';
import { DashboardStats } from '../../models/dashboard-stats.model';
import { CombinedStatsCardComponent } from './components/combined-stats-card.component';

import { UserTicketsTableComponent } from '../../features/users/components/user-tickets-table.component';
import { ProjectUserListComponent } from './components/project-user-list.component';
import { UserListComponent } from './components/user-list.component';

import { ProjectService } from '../../services/project.service';
import { UserService } from '../../services/user.service';
import { UserWithAssignments } from '../../models/dashboard-data.model';
import { Project } from '../../models/project.model';
import { forkJoin } from 'rxjs';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CombinedStatsCardComponent,
    UserTicketsTableComponent,
    ProjectUserListComponent,
    UserListComponent    
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  private dashboardService = inject(DashboardService);
  private projectService = inject(ProjectService);
  private userService = inject(UserService);

  public stats: WritableSignal<DashboardStats | null> = signal(null);
  public projects: WritableSignal<Project[]> = signal([]);
  public usersWithTicketCounts: WritableSignal<UserWithAssignments[]> = signal([]);

  ngOnInit(): void {
    this.loadDashboardData();
  }

  private loadDashboardData(): void {
    forkJoin({
      stats: this.dashboardService.getDashboardStats(),
      projects: this.projectService.getAllProjects(),
      users: this.userService.getUsersWithTicketCounts(),
    }).subscribe({
      next: (data: { stats: DashboardStats, projects: Project[], users: UserWithAssignments[] }) => {
        this.stats.set(data.stats);
        this.projects.set(data.projects);
        this.usersWithTicketCounts.set(data.users);
        console.log('Users with ticket counts:', this.usersWithTicketCounts());
      },
      error: (err) => console.error('Failed to load dashboard data', err),
    });
  }
}