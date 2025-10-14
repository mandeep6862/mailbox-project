import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MessageList } from "../message-list/message-list";
import { MessageView } from "../message-view/message-view";
import { LeftNav } from "../left-nav/left-nav";

@Component({
  selector: 'app-mailbox',
  imports: [CommonModule, LeftNav, MessageList, MessageView],
  templateUrl: './mailbox.html',
  styleUrl: './mailbox.scss'
})
export class Mailbox {
  selectedFolder = 'Inbox';
  selectedMessage: any = null;

  emails = [
    { sender: 'Alice', subject: 'Hello!', snippet: 'How are you?', date: '2025-10-01', avatar: '/avatars/alice.svg', unread: true },
    { sender: 'Bob', subject: 'Meeting', snippet: 'Let’s reschedule...', date: '2025-09-30', avatar: '/avatars/bob.svg', unread: false },
    { sender: 'Carol', subject: 'Design Review', snippet: 'Please check the latest XD...', date: '2025-09-28', avatar: '/avatars/carol.svg', unread: false }
  ];

  constructor() {
    this.autoSelectFirst();
  }

  onFolderChange(folder: string) {
    this.selectedFolder = folder;
    // For now keep same mock data; in real app we'd load per-folder.
    this.autoSelectFirst();
  }

  onSelectMessage(email: any) {
    this.selectedMessage = email;
  }

  private autoSelectFirst() {
    this.selectedMessage = this.emails.length ? this.emails[0] : null;
  }
}
