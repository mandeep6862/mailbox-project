import { Component, Input } from '@angular/core';
import { CommonModule, LowerCasePipe } from '@angular/common';

@Component({
  selector: 'app-message-view',
  imports: [CommonModule, LowerCasePipe],
  templateUrl: './message-view.html',
  styleUrl: './message-view.scss'
})
export class MessageView {
  @Input() message: any;
}
