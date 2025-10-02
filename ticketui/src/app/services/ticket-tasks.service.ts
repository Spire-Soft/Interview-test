// Ticket Tasks Service
import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { TicketTaskDto } from '../models/ticket-task.dto';
import { computed, inject } from '@angular/core';
import { CreateTicketTaskRequest } from '../models/Requests/create.ticket-task.dto';
import { tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { TicketTaskAssignDto } from '../models/Requests/ticket-task.assign.dto';


@Injectable({ providedIn: 'root' })
export class TicketTasksService {
    private http = inject(HttpClient);
    private baseUrl = environment.apiUrl
    private apiUrl = `${this.baseUrl}/tasks`
    private ticketsUrl =`${this.baseUrl}/tickets`

    private _ticketTasks = signal<TicketTaskDto[]>([]);
    ticketTasks = this._ticketTasks.asReadonly();

    ticketsTasksCount = computed(() => this._ticketTasks().length);

    constructor() {
        this.loadTicketTasks();
    }

    loadTicketTasks() {
        this.http
            .get<TicketTaskDto[]>(this.apiUrl)
            .subscribe((ticketTasks) => this._ticketTasks.set(ticketTasks));
    }

    getTicketTaskById(id: number) {
        return this.http.get<TicketTaskDto>(`${this.apiUrl}/${id}`);
    }

    addTask(request: CreateTicketTaskRequest) {
        return this.http
            .post<TicketTaskDto>(`${this.ticketsUrl}/${request.ticketId}/tasks`, request)
            .pipe(
                tap((newTask: any) => {
                    this._ticketTasks.update((curr) => [...curr, newTask]);
                })
            );
    }

    assignUser(request: TicketTaskAssignDto) {
      return this.http.post(`${this.apiUrl}/${request.ticketTaskId}/assign/${request.userId}`, null)
    }
}
