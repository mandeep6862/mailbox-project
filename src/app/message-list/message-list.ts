import { Component, EventEmitter, Input, Output, SimpleChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmailCard } from 'ui-library';

@Component({
  selector: 'app-message-list',
  imports: [CommonModule, EmailCard],
  templateUrl: './message-list.html',
  styleUrl: './message-list.scss'
})
export class MessageList {
  @Input() emails: any[] = [];
  @Input() selected: any;
  @Output() selectMessage = new EventEmitter<any>();

  select(email: any) {
    this.selectMessage.emit(email);
  }
}
