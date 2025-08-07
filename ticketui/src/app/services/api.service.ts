
import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpParams } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';
import { environment } from '../../environments/environment.prod';

/**
 * A base service for making API requests.
 * It handles the base URL, error handling, and provides generic methods
 * for GET, POST, PUT, and DELETE requests.
 */
@Injectable({
  providedIn: 'root',
})
export class ApiService {
  // Use inject() for a modern, constructor-less DI pattern
  private http = inject(HttpClient);

  // The base URL for all API requests. This should be provided in the app's configuration.
  /**
   * Performs a GET request.
   * @param path The URL path for the request (e.g., '/users').
   * @param params Optional HTTP parameters.
   * @returns An Observable of the HTTP response.
   */
  private baseUrl = environment.apiUrl;

  get<T>(path: string, params: HttpParams = new HttpParams()): Observable<T> {
    return this.http
      .get<T>(`${this.baseUrl}/v1${path}`, { params })
      .pipe(catchError(this.handleError));
  }

  /**
   * Performs a POST request.
   * @param path The URL path for the request.
   * @param body The request body.
   * @returns An Observable of the HTTP response.
   */
  post<T>(path: string, body: object = {}): Observable<T> {
    return this.http
      .post<T>(`${this.baseUrl}/v1${path}`, body)
      .pipe(catchError(this.handleError));
  }

  /**
   * Performs a PUT request.
   * @param path The URL path for the request.
   * @param body The request body.
   * @returns An Observable of the HTTP response.
   */
  put<T>(path: string, body: object = {}): Observable<T> {
    return this.http
      .put<T>(`${this.baseUrl}/v1${path}`, body)
      .pipe(catchError(this.handleError));
  }

  /**
   * Performs a DELETE request.
   * @param path The URL path for the request.
   * @returns An Observable of the HTTP response.
   */
  delete<T>(path: string): Observable<T> {
    return this.http
      .delete<T>(`${this.baseUrl}/v1${path}`)
      .pipe(catchError(this.handleError));
  }

  /**
   * A centralized error handler for all API requests.
   * @param error The HttpErrorResponse.
   * @returns An Observable that throws the error.
   */
  private handleError(error: HttpErrorResponse) {
    // Log the error to the console for debugging purposes
    console.error('An API error occurred:', error.error);

    // Here you could add more sophisticated error handling, such as:
    // - Transforming the error for user consumption
    // - Sending the error to a remote logging service
    // - Showing a user-friendly notification (e.g., using a Toast service)

    // Return an observable with a user-facing error message.
    return throwError(
      () => new Error('Something went wrong. Please try again later.')
    );
  }
}
