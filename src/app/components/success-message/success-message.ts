import {Component, Input} from '@angular/core';
import {NgbAlertModule} from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-success-message',
  imports: [NgbAlertModule],
  templateUrl: './success-message.html',
  styleUrl: './success-message.css',
})
export class SuccessMessage {
  @Input("msg") msg : string = "";
}
