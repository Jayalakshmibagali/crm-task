import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { MatTabsModule } from '@angular/material/tabs';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatIconModule } from '@angular/material/icon';
import { AssignedJobs } from '../../tabs/assigned-jobs/assigned-jobs';
import { MatDialog } from '@angular/material/dialog';
import { CandidateComponent } from '../../candidate/candidate/candidate';
import { CandidateService } from '../../../service/candidate.service';
import { Candidate } from '../../../interface/candidate.interface';

@Component({
  selector: 'app-left-side-block',
  imports: [CommonModule, MatTabsModule, MatSlideToggleModule, MatIconModule, AssignedJobs],
  templateUrl: './left-side-block.html',
  styleUrls: ['./left-side-block.css'],
})
export class LeftSideBlock implements OnInit {
  private dialog = inject(MatDialog);
  private candidateService = inject(CandidateService);
  private changeDetect = inject(ChangeDetectorRef);

  candidate: Candidate | null = null;
  candidateProfile: any[] = [];
  profileDataLeft: any[] = [];
  profileDataRight: any[] = [];

  jobs = [
    { title: 'Senior Product Manager', company: 'Recruit CRM', user: 'William Sample', date: 'Jul 10, 2023' },
    { title: 'Senior Product Manager', company: 'Recruit CRM', user: 'William Sample', date: 'Jul 10, 2023' },
    { title: 'Senior Product Manager', company: 'Recruit CRM', user: 'William Sample', date: 'Jul 10, 2023' },
  ];

ngOnInit(): void {
  this.candidateService.fetchCandidate();

  this.candidateService.candidate$.subscribe((data) => {
    if (data) {
      this.candidate = data;
      this.updateProfileData(data);
      this.changeDetect.detectChanges();
    }
  });
}


  public openCandidateDialog() {
    this.dialog
      .open(CandidateComponent, {
        width: '600px',
    
        data: this.candidate,
        disableClose: true,
      })
      .afterClosed()
      .subscribe((updatedCandidate: Candidate | undefined) => {
        if (updatedCandidate) {
          this.candidate = updatedCandidate;
          this.updateProfileData(updatedCandidate);
          this.changeDetect.detectChanges();
        }
      });
  }

  private updateProfileData(candidate: Candidate) {
    this.candidateProfile = [{ ...candidate }];

    this.profileDataLeft = [
      { id: 1, heading: 'Current Organization', name: candidate.organization },
      { id: 2, heading: 'Skills', name: candidate.skills },
      { id: 3, heading: 'Available From', name: candidate.date },
      { id: 4, heading: 'Current Salary', name: `${candidate.salary}` },
      { id: 5, heading: 'Notice Period', name: candidate.noticePeriod },
      { id: 6, heading: 'Full Address', name: candidate.address },
      { id: 7, heading: 'Resume', name: 'Resume' },
      { id: 8, heading: 'Total Experience', name: `${candidate.experience} Years` },
    ];

    this.profileDataRight = [
      { id: 1, heading: 'Summary', name: candidate.organization },
      { id: 2, heading: 'Current Employment Status', name: candidate.currentEmploymentStatus },
      { id: 3, heading: 'Date of Birth', name: candidate.dob },
      { id: 4, heading: 'Relevant Experience', name: `${candidate.relevantExperience} Years` },
      { id: 5, heading: 'Salary Expectation', name: `$${candidate.expectedSalary}` },
      { id: 6, heading: 'Status', name: candidate.status },
      { id: 7, heading: 'Salary Type', name: candidate.salaryType },
      { id: 8, heading: 'Current Employment Status', name: candidate.currentEmploymentStatus },
      { id: 9, heading: 'Language Skills', name: candidate.languageSkills },
    ];
  }
}
