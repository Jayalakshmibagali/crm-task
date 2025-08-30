import { Injectable } from '@angular/core';
import { BehaviorSubject, delay, of } from 'rxjs';
import { Candidate } from '../interface/candidate.interface';


@Injectable({ providedIn: 'root' })
export class CandidateService {
  private candidateSubject = new BehaviorSubject<Candidate | null>(null);
  candidate$ = this.candidateSubject.asObservable();

  private mockCandidate: Candidate = {
    id: 1,
    name: 'Rahul Sharma',
    title: 'Frontend Developer',
    designation:'Senior Product Manager',
    country:'India',
    city:'Bangalore',
    location: 'Bangalore, India',
    email: 'rahul.sharma@example.com',
    phone: '9876543210',
    date:'Jul, 14, 2023',
    organization: 'Infosys',
    skills: 'Angular, TypeScript, JavaScript, HTML, CSS',
    salary: 850000,
    expectedSalary: 950000,
    experience: 3,
    totalExperience: 3,
    address:'Hsr layout',
    summary: 'Frontend developer with strong expertise in Angular and modern JavaScript frameworks.',
    noticePeriod: '2 Months',
    dob: '1995-06-15',
    relevantExperience: 2.5,
    salaryExpectation: 950000,
    status: 'Active',
    salaryType: 'CTC',
    currentEmploymentStatus: 'Employed',
    languageSkills: 'English, Hindi'
  }

  /** Simulate GET API */
  fetchCandidate() {
    return of(this.mockCandidate).pipe(delay(500)).subscribe(candidate => {
      this.candidateSubject.next(candidate);
    });
  }

  /** Simulate PUT API */
  updateCandidate(updatedData: Partial<Candidate>) {
    const current = this.candidateSubject.value!;
    const updated = { ...current, ...updatedData };
    return of(updated).pipe(delay(500)).subscribe(result => {
      this.candidateSubject.next(result);
    });
  }
}
