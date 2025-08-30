import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatFormField, MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-sidenav',
  imports: [CommonModule,MatFormFieldModule,MatInputModule],
  templateUrl: './sidenav.html',
  styleUrl: './sidenav.css'
})
export class Sidenav {
 isOpen = false; 

  toggleSidebar() {
    this.isOpen = !this.isOpen;
  }
}
