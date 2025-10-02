import { Routes } from '@angular/router';
import { DashboardPageComponent } from './features/dashboard/dashboard.page.component';
import { UsersPageComponent } from './features/users/users.page.component';
import { TicketsPageComponent } from './features/tickets/tickets.page.component';
import { TicketTasksPageComponent } from './features/ticket-tasks/ticket-tasks.page.component';
import { ProjectsPageComponent } from './features/projects/projects.page.component';
import { PageLayoutComponent } from './layout/page.layout';
import { UserDetailsPageComponent } from './features/users/user-details.page.component';
import { ProjectDetailPageComponent } from './features/projects/project-detail.page.component';
import { TicketDetailsPageComponent } from './features/tickets/ticket-detials.page.component';
import { TicketTaskDetailPageComponent } from './features/ticket-tasks/ticket-task-detial.page.component';

export const routes: Routes = [
  {
    path: '',
    component: PageLayoutComponent,
    children: [
      { path: 'dashboard', component: DashboardPageComponent },
      { path: 'users', component: UsersPageComponent },
      { path: 'users/:id', component: UserDetailsPageComponent },
      { path: 'projects', component: ProjectsPageComponent },
      { path: 'projects/:id', component: ProjectDetailPageComponent },
      { path: 'tickets', component: TicketsPageComponent },
      { path: 'tickets/:id', component: TicketDetailsPageComponent },
      { path: 'ticket-tasks', component: TicketTasksPageComponent },
      { path: 'ticket-tasks/:id', component: TicketTaskDetailPageComponent },
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }
    ]
  }
];