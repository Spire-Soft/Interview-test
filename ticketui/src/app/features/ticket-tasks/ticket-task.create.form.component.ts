import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TicketTasksService } from '../../services/ticket-tasks.service';
import { TicketService } from '../../services/tickets.service';
import { UsersService } from '../../services/users.service';
import { CreateTicketTaskRequest } from '../../models/Requests/create.ticket-task.dto';

@Component({
    selector: 'app-add-ticket-task-form',
    standalone: true,
    imports: [CommonModule, ReactiveFormsModule],
    template: `
    <form [formGroup]="form" (ngSubmit)="onSubmit()" class="card p-3">
      <h5>Add Task</h5>
      <div class="mb-3">
        <label class="form-label">Assign Ticket</label>
        <select class="form-select" formControlName="ticketId">
          <option value="">-- Select Ticket --</option>
          <option *ngFor="let ticket of tickets()" [value]="ticket.id">
            {{ ticket.description }}
          </option>
        </select>
        <div
          class="text-danger small"
          *ngIf="form.get('ticketId')?.invalid && form.get('ticketId')?.touched"
        >
          Assigned user is required
        </div>
      </div>

      <div class="mb-3">
        <label class="form-label">Assign To</label>
        <select class="form-select" formControlName="assignedUserId">
          <option value="">-- Select User --</option>
          <option *ngFor="let user of users()" [value]="user.id">
            {{ user.name }}
          </option>
        </select>
        <div
          class="text-danger small"
          *ngIf="
            form.get('assignedUserId')?.invalid &&
            form.get('assignedUserId')?.touched
          "
        >
          Assigned user is required
        </div>
      </div>

      <div class="mb-3">
        <label class="form-label">Description</label>
        <input
          type="text"
          class="form-control"
          formControlName="description"
          placeholder="Task description"
        />
        <div
          class="text-danger small"
          *ngIf="
            form.get('description')?.invalid && form.get('description')?.touched
          "
        >
          Description is required
        </div>
      </div>

      <button class="btn btn-primary" type="submit" [disabled]="form.invalid">
        Add Task
      </button>
    </form>
  `,
})
export class AddTicketTaskFormComponent {
    private ticketService = inject(TicketService);
    private usersService = inject(UsersService);
    private fb = inject(FormBuilder);
    private tasksService = inject(TicketTasksService);

    @Output() ticketTaskCreated = new EventEmitter<any>();

    users = this.usersService.users;
    tickets = this.ticketService.tickets;

    form = this.fb.group({
        ticketId: ['', Validators.required],
        description: ['', Validators.required],
        assignedUserId: ['', Validators.required],
    });

    onSubmit() {
        if (this.form.invalid) return;

        const createTicketTaskDto: CreateTicketTaskRequest = {
            ticketId: Number(this.form.value.ticketId),
            description: this.form.value.description!,
            assignedUserId: Number(this.form.value.assignedUserId),
        };

        this.tasksService.addTask(createTicketTaskDto).subscribe({
            next: () => {
                this.form.reset();
                this.ticketTaskCreated.emit(true)
            },
            error: (err) => console.error('Error creating task:', err),
        });
    }
}
