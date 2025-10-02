import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { TicketDto } from '../models/ticket.dto';
import { CreateTicketRequest } from '../models/Requests/create.ticket.dto';
import { tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { TicketAssignDto } from '../models/Requests/ticketAssign.dto';

@Injectable({ providedIn: 'root' })
export class TicketService {
    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/tickets`

    private _tickets = signal<TicketDto[]>([]);
    tickets = this._tickets.asReadonly();

    ticketsCount = computed(() => this._tickets().length);

    constructor() {
        this.loadTickets();
    }

    loadTickets() {
        this.http
            .get<TicketDto[]>(this.apiUrl)
            .subscribe((t) => this._tickets.set(t));
    }

    getTicketById(id: number) {
        return this.http.get<TicketDto>(`${this.apiUrl}/${id}`);
    }

    createTicket(request: CreateTicketRequest) {
        return this.http.post<TicketDto>(this.apiUrl, request).pipe(
            tap((newTicket) => {
                this._tickets.update((current) => [...current, newTicket]);
            })
        );
    }

    assignUser(request: TicketAssignDto) {
        return this.http.post(`${this.apiUrl}/${request.ticketId}/assign/${request.userId}`, null)
    }
}
