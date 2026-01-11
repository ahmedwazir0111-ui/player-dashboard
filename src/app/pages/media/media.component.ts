import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-media',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './media.component.html',
})
export class MediaComponent {
  tab: 'all' | 'photos' | 'videos' = 'all';
  mediaItems = [
    {
      type: 'photo',
      title: 'Trophy Celebration',
      date: 'Dec 18, 2024',
      src: 'https://picsum.photos/seed/media-photo-001/1200/900',
    },
    {
      type: 'video',
      title: 'Training Drills Session',
      date: 'Dec 10, 2024',
      src: 'https://picsum.photos/seed/media-video-001/1200/900',
    },
    {
      type: 'photo',
      title: 'Team Lineup',
      date: 'Dec 05, 2024',
      src: 'https://picsum.photos/seed/media-photo-002/1200/900',
    },
    {
      type: 'video',
      title: 'Match Day Highlights',
      date: 'Nov 28, 2024',
      src: 'https://picsum.photos/seed/media-video-002/1200/900',
    },
    {
      type: 'video',
      title: 'Skill Practice',
      date: 'Nov 20, 2024',
      src: 'https://picsum.photos/seed/media-video-003/1200/900',
    },
    {
      type: 'photo',
      title: 'Awards Ceremony',
      date: 'Nov 12, 2024',
      src: 'https://picsum.photos/seed/media-photo-003/1200/900',
    },
    {
      type: 'photo',
      title: 'Team Huddle',
      date: 'Nov 05, 2024',
      src: 'https://picsum.photos/seed/media-photo-004/1200/900',
    },
    {
      type: 'video',
      title: 'Finishing Drills',
      date: 'Oct 28, 2024',
      src: 'https://picsum.photos/seed/media-video-004/1200/900',
    },
  ];

  get filteredMedia() {
    if (this.tab === 'all') {
      return this.mediaItems;
    }

    const type = this.tab === 'photos' ? 'photo' : 'video';
    return this.mediaItems.filter((item) => item.type === type);
  }
}
