import {Component, inject, OnInit, signal} from '@angular/core';
import {SuccessMessage} from '../success-message/success-message';
import {DangerMessage} from '../danger-message/danger-message';
import {IRef, RefsService} from '../../services/refs-service';
import {UtilService} from '../../services/util-service';

@Component({
  selector: 'app-tests',
  imports: [
    SuccessMessage,
    DangerMessage
  ],
  templateUrl: './tests.html',
  styleUrl: './tests.css',
})
export class Tests implements OnInit {
  private refsService = inject(RefsService);
// signal pour stocker les couleurs
  colors = signal<IRef[]>([]);
  selectedColor = signal<IRef | null>(null);

  ngOnInit(): void {
    this.setColorAndSortThems();
  }

  onColorChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    const id = Number(target.value);
    const chosen = this.colors().find(c => c.id === id) || null;
    this.selectedColor.set(chosen);
  }

  private setColorAndSortThems() {
    this.refsService.getCouleurs().subscribe(data => {
      this.colors.set(UtilService.sortBy(data, 'lib', false));
    });
  }
}
