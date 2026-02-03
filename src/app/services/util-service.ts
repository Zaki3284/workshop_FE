import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UtilService {

  constructor() {}

  // Tri générique d’un tableau d’objets par clé
  static sortBy<T>(array: T[], key: keyof T, asc: boolean = true): T[] {
    return array.sort((a, b) => {
      const valA = a[key];
      const valB = b[key];
      if (valA < valB) return asc ? -1 : 1;
      if (valA > valB) return asc ? 1 : -1;
      return 0;
    });
  }

  // Formatage d’une date en chaîne lisible
  formatDate(date: Date): string {
    return date.toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  }

  // Formatage d’un nombre avec séparateur
  formatNumber(num: number): string {
    return new Intl.NumberFormat('fr-FR').format(num);
  }
}
