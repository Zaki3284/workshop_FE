import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface IRef {
  id: number;
  lib: string;
}

@Injectable({
  providedIn: 'root'
})
export class RefsService {

  private marques: IRef[] = [
    { id: 1, lib: 'Toyota' },
    { id: 2, lib: 'BMW' },
    { id: 3, lib: 'Mercedes' },
    { id: 4, lib: 'Renault' }
  ];

  private couleurs: IRef[] = [
    { id: 1, lib: 'Rouge' },
    { id: 2, lib: 'Bleu' },
    { id: 3, lib: 'Noir' },
    { id: 4, lib: 'Blanc' },
    { id: 5, lib: 'Gris' }
  ];

  private etats: IRef[] = [
    { id: 1, lib: 'Neuf' },
    { id: 2, lib: 'Occasion' },
    { id: 3, lib: 'Reconditionné' }
  ];

  constructor() {}

  getMarques(): Observable<IRef[]> {
    return of(this.marques);
  }

  getCouleurs(): Observable<IRef[]> {
    return of(this.couleurs);
  }

  getEtats(): Observable<IRef[]> {
    return of(this.etats);
  }
}
