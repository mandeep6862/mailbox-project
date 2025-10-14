import { CommonModule, DatePipe } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

export interface Email {
id: string;
senderName: string;
senderAvatar?: string;
subject: string;
snippet?: string;
date: string;
unread?: boolean;
}

@Component({
  selector: 'ui-email-card',
  imports: [CommonModule],
  templateUrl: './email-card.html',
  styleUrl: './email-card.scss'
})
export class EmailCard {
  @Input() sender!: string;
  @Input() subject!: string;
  @Input() snippet!: string;
  @Input() date!: string;
  @Input() avatar?: string;
  @Input() unread: boolean = false;
  @Input() selected: boolean = false;
  @Input() attachmentsCount?: number;
}
