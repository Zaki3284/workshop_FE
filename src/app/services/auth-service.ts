import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, catchError, tap, throwError } from 'rxjs';
import { StateManagerService } from './state-manager-service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private http = inject(HttpClient);
  private stateManager = inject(StateManagerService);

  private tokenKey = 'auth_token';
  private errorSubject = new BehaviorSubject<string | null>(null);

  // Observable pour les erreurs (utilisé par les composants pour afficher DangerMessageComponent)
  error$ = this.errorSubject.asObservable();

  login(user: { username: string; password: string }): Observable<any> {
    this.clearError();

    return this.http.post<any>('/auth/login', user).pipe(
      tap(response => {
        // Stocker le token
        if (response.token) {
          sessionStorage.setItem(this.tokenKey, response.token);
        }
        // Stocker l'utilisateur courant dans StateManagerService
        this.stateManager.setUser(response.user || response);
      }),
      catchError(error => {
        // Afficher le message d'erreur via l'observable
        const message = error.error?.message || 'Échec de connexion. Veuillez réessayer.';
        this.errorSubject.next(message);
        return throwError(() => error);
      })
    );
  }

  logout(): Observable<any> {
    return this.http.post<any>('/auth/logout', {}).pipe(
      tap(() => {
        this.clearLocalSession();
      }),
      catchError(error => {
        // Nettoyer la session même en cas d'erreur
        this.clearLocalSession();
        return throwError(() => error);
      })
    );
  }

  private clearLocalSession(): void {
    // Supprimer le token
    sessionStorage.removeItem(this.tokenKey);
    // Nettoyer l'utilisateur courant
    this.stateManager.clearUser();
    this.clearError();
  }

  getToken(): string | null {
    return sessionStorage.getItem(this.tokenKey);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  clearError(): void {
    this.errorSubject.next(null);
  }
}
