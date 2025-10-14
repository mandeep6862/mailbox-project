import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'ui-side-nav',
  imports: [CommonModule],
  templateUrl: './side-nav.html',
  styleUrl: './side-nav.scss'
})
export class SideNav {
  @Input() selected?: string;
  @Output() folderSelected = new EventEmitter<string>();

  folders = ['Inbox', 'Sent', 'Drafts', 'Trash'];

  selectFolder(folder: string) {
    this.folderSelected.emit(folder);
  }
}
