import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StateManagerService {

  private currentUserKey = 'currentUser';
  private userSubject = new BehaviorSubject<any>(this.getUser());

  constructor() {}

  // Sauvegarde utilisateur courant dans sessionStorage
  setUser(user: any): void {
    sessionStorage.setItem(this.currentUserKey, JSON.stringify(user));
    this.userSubject.next(user);
  }

  // Récupération utilisateur courant
  getUser(): any {
    const data = sessionStorage.getItem(this.currentUserKey);
    return data ? JSON.parse(data) : null;
  }

  // Observable pour partager l’état entre composants
  getUserObservable() {
    return this.userSubject.asObservable();
  }

  // Nettoyage
  clearUser(): void {
    sessionStorage.removeItem(this.currentUserKey);
    this.userSubject.next(null);
  }
}
