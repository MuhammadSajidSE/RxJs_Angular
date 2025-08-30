import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { Subscription, toArray, from } from 'rxjs';

@Component({
  selector: 'app-to-array',
  standalone: true,
  imports: [NgFor],
  templateUrl: './to-array.component.html',
  styleUrl: './to-array.component.css'
})
export class ToArrayComponent {
  toArraydata: string[] = [];
  senddata: string[] = ["Baber", "Khalid", "Sajid", "Javed", "Urooj"];
  toArraySubcription: Subscription | undefined;
  toArraySubscribe(): void {

    this.toArraySubcription = from(this.senddata).pipe(toArray()).subscribe((data) => {
      this.toArraydata.push(...data);
      console.log(this.toArraydata);
    })
  }
  toArrayUnsubscribe(): void {
    this.toArraySubcription?.unsubscribe();
    this.toArraydata = [];
  }
}
