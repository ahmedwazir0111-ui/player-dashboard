import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

type Msg = { from: 'me' | 'them'; text: string; time: string };
type Thread = { name: string; role?: string; snippet: string; timeAgo: string; unread?: number; avatarLetter: string; msgs: Msg[] };

@Component({
  selector: 'app-communication',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './communication.component.html',
})
export class CommunicationComponent {
  threads: Thread[] = [
    {
      name: 'Coach Martinez',
      role: 'Offline',
      snippet: 'Great performance in today’s training!',
      timeAgo: '10 mins ago',
      unread: 2,
      avatarLetter: 'C',
      msgs: [
        { from: 'them', text: 'Hi Marcus, how are you feeling after yesterday’s session?', time: '9:30 AM' },
        { from: 'me', text: 'Feeling great coach! Ready for more training', time: '9:35 AM' },
        { from: 'them', text: 'Excellent! Keep up the good work.', time: '9:40 AM' },
        { from: 'them', text: 'Great performance in today’s training!', time: '10:15 AM' },
        { from: 'them', text: 'Your speed and accuracy have improved significantly. Keep it up! ⚽', time: '10:16 AM' },
        { from: 'me', text: 'Thank you coach! 💪', time: '10:00 AM' },
      ],
    },
    { name: 'Team Captain - Alex', snippet: 'Team meeting at 3 PM tomorrow', timeAgo: '1 hour ago', unread: 0, avatarLetter: 'T', msgs: [] },
    { name: 'Dr. Thompson', snippet: 'Your fitness report is ready', timeAgo: '3 hours ago', unread: 1, avatarLetter: 'D', msgs: [] },
    { name: 'Coach Garcia', snippet: 'New training schedule uploaded', timeAgo: '5 hours ago', unread: 0, avatarLetter: 'C', msgs: [] },
    { name: 'Training Group - Elite Strikers', snippet: 'Sarah: See you all tomorrow! 🔥', timeAgo: '2 hours ago', unread: 5, avatarLetter: 'T', msgs: [] },
  ];

  active = this.threads[0];
}
