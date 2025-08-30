import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-final-promice',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './final-promice.component.html',
  styleUrls: ['./final-promice.component.css']   // <-- ✅ must be "styleUrls"
})
export class FinalPromiceComponent {
  public card1data: string = "Click the button to fetch data";

  public async card1func(): Promise<void> {
    this.card1data = await "Data is fetching...";
    setTimeout(() => {
      this.card1data = "Muhammad Sajid";
    }, 10000);
  }
}
