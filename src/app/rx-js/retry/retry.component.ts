import { Component } from '@angular/core';
import { RetryServiceService } from '../../service/retry-service.service';
import { NgFor, NgIf } from '@angular/common';

@Component({
  selector: 'app-retry',
  templateUrl: './retry.component.html',
    imports:[NgIf,NgFor],
  styleUrls: ['./retry.component.css']
})
export class RetryComponent {
  attemptCount = 0;
  errorMessage = '';
  userData: any;
  isLoading = false;  // 👈 loader flag

  constructor(private userService: RetryServiceService) {}

  getData(): void {
    this.errorMessage = '';
    this.userData = null;
    this.attemptCount = 0;
    this.isLoading = true; // show loader when request starts

    this.userService.GetData().subscribe({
      next: (data) => {
        this.userData = data;
        this.isLoading = false; // hide loader
      },
      error: () => {
        this.errorMessage = "❌ Something went wrong after 4 attempts!";
        this.isLoading = false; // hide loader
      }
    });
  }
}



