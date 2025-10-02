import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { UsersService } from '../../services/users.service';
import { ProjectsService } from '../../services/projects.service';
import { ProjectAssignDto } from '../../models/Requests/project.assign.dto';

@Component({
    selector: 'app-project-assign-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="ticket-form">

      <div class="mb-3">
        <label for="user" class="form-label">Assigned User</label>
        <select id="user" formControlName="userId" class="form-select">
          <option value="">-- Select User --</option>
          <option *ngFor="let user of users()" [value]="user.id">
            {{ user.name }}
          </option>
        </select>
        <div
          class="text-danger"
          *ngIf="
            form.controls['userId'].touched &&
            form.controls['userId'].invalid
          "
        >
          User is required.
        </div>
      </div>

      <button type="submit" class="btn btn-primary" [disabled]="form.invalid">
        Assign User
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
export class ProjectAssignForm {
    private fb = inject(FormBuilder);
    private usersService = inject(UsersService);
    private projectsService = inject(ProjectsService);

    @Input() projectId?: Number;  
    @Output() projectAssigned = new EventEmitter<any>();

    users = this.usersService.users;

    form = this.fb.group({
        userId: ['', Validators.required],
    });

    onSubmit(): void {
        if (this.form.valid) {
            const formValue = this.form.value;

            const projectAssignDto: ProjectAssignDto = {
                projectId: Number(this.projectId),
                userId: Number(formValue.userId),
            };

            this.projectsService.assignUser(projectAssignDto).subscribe({
                next: () => {
                    this.form.reset();
                    this.projectAssigned.emit(true);
                },
                error: (err) => console.error('Error Assigning User:', err),
            });
        }
    }
}
