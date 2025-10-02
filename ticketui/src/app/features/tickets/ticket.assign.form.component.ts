import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { TicketService } from '../../services/tickets.service';
import { UsersService } from '../../services/users.service';
import { TicketAssignDto } from '../../models/Requests/ticketAssign.dto';

@Component({
    selector: 'app-ticket-assign-form',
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
export class TicketAssignForm {
    private fb = inject(FormBuilder);
    private usersService = inject(UsersService);
    private ticketService = inject(TicketService);

    @Input() ticketId?: Number;  
    @Output() ticketAssigned = new EventEmitter<any>();

    users = this.usersService.users;

    form = this.fb.group({
        userId: ['', Validators.required],
    });

    onSubmit(): void {
        if (this.form.valid) {
            const formValue = this.form.value;

            const ticketAssignDto: TicketAssignDto = {
                ticketId: Number(this.ticketId),
                userId: Number(formValue.userId),
            };

            this.ticketService.assignUser(ticketAssignDto).subscribe({
                next: () => {
                    this.form.reset();
                    this.ticketAssigned.emit(true)
                },
                error: (err) => console.error('Error Assigning User:', err),
            });
        }
    }
}
