import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Project } from '../../../models/project.model';

@Component({
  selector: 'app-project-user-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './project-user-list.component.html',
  styleUrl: './project-user-list.component.scss'
})
export class ProjectUserListComponent {
  @Input({ required: true }) projects!: Project[];
}