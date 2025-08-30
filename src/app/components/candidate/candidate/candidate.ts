import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CandidateService } from '../../../service/candidate.service';
import { Candidate } from '../../../interface/candidate.interface';
import {
  MatDialogRef,
  MatDialogActions,
  MatDialogModule,
  MAT_DIALOG_DATA,
} from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { EMAIL_REGEX, PHONE_REGEX } from '../../../service/validators-regex';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';


@Component({
  selector: 'app-candidate',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './candidate.html',
  styleUrls: ['./candidate.css'],
})
export class CandidateComponent {
  private fb = inject(FormBuilder);
  private candidateService = inject(CandidateService);
  private dialogRef = inject(MatDialogRef<CandidateComponent>);
  public data = inject(MAT_DIALOG_DATA) as Candidate;
    private snackBar=inject( MatSnackBar);
  form!: FormGroup;

  candidate!: Candidate;
  isEditing = false;

  constructor() {
    // Reactive form with validation
   this.form = this.fb.group({
  name: [
    this.data.name,
    [Validators.required, Validators.minLength(3), Validators.maxLength(50)],
  ],
  email: [
    this.data.email,
    [Validators.required, Validators.pattern(EMAIL_REGEX)],
  ],
  phone: [
    this.data.phone,
    [Validators.required, Validators.pattern(PHONE_REGEX)],
  ],
  designation: [
    this.data.designation,
    [Validators.required, Validators.minLength(2)],
  ],
  country: [
    this.data.country,
    [Validators.required],
  ],
  city: [
    this.data.city,
    [Validators.required],
  ],
});

  }

  save() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // Merge form values with original candidate data
    const updatedCandidate: Candidate = { ...this.data, ...this.form.value };

    // Update service (optional if your service manages state)
    this.candidateService.updateCandidate(updatedCandidate);

   this.snackBar.open('Candidate details updated successfully  ✅', '', {
    duration: 3000,
    horizontalPosition: 'center',
    verticalPosition: 'top',
  });
    // Close dialog and pass updated data back to parent
    this.dialogRef.close(updatedCandidate);
  }

  cancel() {
    this.dialogRef?.close();
  }
}
