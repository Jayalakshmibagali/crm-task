import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {MatSlideToggleModule} from '@angular/material/slide-toggle';
@Component({
  selector: 'app-assigned-jobs',
  imports: [CommonModule,MatSlideToggleModule],
  templateUrl: './assigned-jobs.html',
  styleUrl: './assigned-jobs.css'
})
export class AssignedJobs {
  jobs = [
    {
      title: 'Senior Product Manager',
      subtitle: 'Recruit CRM',
      user: 'William Sample',
      date: 'Jul 10, 2023',
      status: 'Assigned'
    },
    {
      title: 'Frontend Developer',
      subtitle: 'Tech Corp',
      user: 'Jane Doe',
      date: 'Aug 15, 2023',
      status: 'In Progress'
    },
    {
      title: 'Backend Engineer',
      subtitle: 'Startup Inc',
      user: 'John Smith',
      date: 'Aug 20, 2023',
      status: 'Assigned'
    }
  ];
}
