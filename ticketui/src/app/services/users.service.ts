import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { UserDto } from '../models/user.dto';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class UsersService {
    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/users`

    private _users = signal<UserDto[]>([]);
    users = this._users.asReadonly();

    usersCount = computed(() => this._users().length);

    constructor() {
        this.loadTickets();
    }

    loadTickets() {
        this.http
            .get<UserDto[]>(this.apiUrl)
            .subscribe((users) => this._users.set(users));
    }

    getUserById(id: number) {
        return this.http.get<UserDto>(`${this.apiUrl}/${id}`);
    }

    getUserName(id: number | undefined): string {

        if (id === undefined) {
            return 'Unknown';
        }
        const user = this.users().find(user => user.id === id);
        return user ? user.name : 'Unknown';
    }
}
