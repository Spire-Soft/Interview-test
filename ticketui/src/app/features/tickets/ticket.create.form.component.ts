import { Component, EventEmitter, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { TicketService } from '../../services/tickets.service';
import { UsersService } from '../../services/users.service';
import { ProjectsService } from '../../services/projects.service';
import { CreateTicketRequest } from '../../models/Requests/create.ticket.dto';

@Component({
    selector: 'app-ticket-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="ticket-form">
      <div class="mb-3">
        <label for="project" class="form-label">Project</label>
        <select id="project" formControlName="projectId" class="form-select">
          <option value="">-- Select Project --</option>
          <option *ngFor="let project of projects()" [value]="project.id">
            {{ project.name }}
          </option>
        </select>
        <div
          class="text-danger"
          *ngIf="
            form.controls['projectId'].touched &&
            form.controls['projectId'].invalid
          "
        >
          Project is required.
        </div>
      </div>

      <div class="mb-3">
        <label for="user" class="form-label">Assigned User</label>
        <select id="user" formControlName="assignedUserId" class="form-select">
          <option value="">-- Select User --</option>
          <option *ngFor="let user of users()" [value]="user.id">
            {{ user.name }}
          </option>
        </select>
        <div
          class="text-danger"
          *ngIf="
            form.controls['assignedUserId'].touched &&
            form.controls['assignedUserId'].invalid
          "
        >
          User is required.
        </div>
      </div>

      <div class="mb-3">
        <label for="description" class="form-label">Description</label>
        <textarea
          id="description"
          formControlName="description"
          class="form-control"
          rows="3"
        ></textarea>
        <div
          class="text-danger"
          *ngIf="
            form.controls['description'].touched &&
            form.controls['description'].invalid
          "
        >
          Description must be at least 5 characters.
        </div>
      </div>

      <button type="submit" class="btn btn-primary" [disabled]="form.invalid">
        Create Ticket
      </button>
    </form>
  `,
    styles: [
        `
      .ticket-form {
        max-width: 500px;
      }
    `,
    ],
})
export class TicketFormComponent {
    private fb = inject(FormBuilder);
    private ticketService = inject(TicketService);
    private usersService = inject(UsersService);
    private projectsService = inject(ProjectsService);

    @Output() ticketCreated = new EventEmitter<any>();

    users = this.usersService.users;
    projects = this.projectsService.projects;

    form = this.fb.group({
        projectId: ['', Validators.required],
        assignedUserId: ['', Validators.required],
        description: ['', [Validators.required, Validators.minLength(5)]],
    });

    onSubmit(): void {
        if (this.form.valid) {
            const formValue = this.form.value;

            const dto: CreateTicketRequest = {
                projectId: Number(formValue.projectId),
                assignedUserId: Number(formValue.assignedUserId),
                description: String(formValue.description),
            };

            this.ticketService.createTicket(dto).subscribe({
                next: () => {
                    this.form.reset();
                    this.ticketCreated.emit();
                },
                error: (err) => console.error('Error creating ticket:', err),
            });
        }
    }
}
