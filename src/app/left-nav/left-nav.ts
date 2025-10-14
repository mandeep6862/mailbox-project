import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-left-nav',
  imports: [CommonModule],
  templateUrl: './left-nav.html',
  styleUrl: './left-nav.scss'
})
export class LeftNav {
  @Input() selected: string = 'Inbox';
  @Output() folderSelected = new EventEmitter<string>();

  folders = [
    { label: 'Inbox', icon: 'inbox' },
    { label: 'Flagged', icon: 'star' },
    { label: 'Draft', icon: 'file' },
    { label: 'Sent', icon: 'send' },
    { label: 'Trash', icon: 'trash' },
    { label: 'More', icon: 'more' }
  ];

  selectFolder(label: string) {
    this.folderSelected.emit(label);
  }
}
