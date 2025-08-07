import { User } from './user.model';
import { Project } from './project.model';

export interface ProjectWithUsers extends Project {
  assignedUsers: User[];
}

export interface AssignedTicket {
  id: number;
  description: string;
  projectId: number;
  projectName: string;
}

export interface AssignedTicketTask {
  id: number;
  description: string;
  ticketId: number;
  ticketDescription: string;
}

export interface UserWithAssignments extends User {
  assignedTickets: AssignedTicket[];
  assignedTicketTasks: AssignedTicketTask[];
}
