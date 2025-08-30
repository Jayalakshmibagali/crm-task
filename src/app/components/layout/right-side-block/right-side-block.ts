import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTabsModule } from '@angular/material/tabs';

@Component({
  selector: 'app-right-side-block',
  imports: [CommonModule, MatTabsModule, MatSlideToggleModule, MatIconModule],
  templateUrl: './right-side-block.html',
  styleUrl: './right-side-block.css',
})
export class RightSideBlock {
  activityCard = [
    {
      note: 'Note',
      todo: 'TODO',
      text: ` Lorem dolore sit et aute cupidatat eu Lorem tempor proident consequat.
               In dolore mollit laborum ex cillum laboris occaecat ipsum Lorem cupidatat.`,
      link: '1 Association(s)',
      name: 'John Doe',
      time: 'Jul 12, 2023, 11:54 am',
    },
    {
      note: 'Note',
      todo: 'TODO',
      text: ` Lorem dolore sit et aute cupidatat eu Lorem tempor proident consequat.
               In dolore mollit laborum ex cillum laboris occaecat ipsum Lorem cupidatat.`,
      link: '1 Association(s)',
      name: 'John Doe',
      time: 'Jul 12, 2023, 11:54 am',
    },
    {
      note: 'Note',
      todo: 'TODO',
      text: ` Lorem dolore sit et aute cupidatat eu Lorem tempor proident consequat.
              In dolore mollit laborum ex cillum laboris occaecat ipsum Lorem cupidatat.`,
      link: '1 Association(s)',
      name: 'John Doe',
      time: 'Jul 12, 2023, 11:54 am',
    },
  ];
}
