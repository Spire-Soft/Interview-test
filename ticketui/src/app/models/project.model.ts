export interface Project {
  id: number;
  name: string;
  description: string;
  status: 'Open' | 'InProgress' | 'Closed';
  createdAt: string;
  updatedAt: string;
}