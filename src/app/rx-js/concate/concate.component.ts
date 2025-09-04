import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { concat, interval, map, merge, Observable, observeOn, take } from 'rxjs';

@Component({
  selector: 'app-concate',
  imports: [NgFor],
  templateUrl: './concate.component.html',
  styleUrl: './concate.component.css'
})
export class ConcateComponent {
  Source1 = interval(1000).pipe(take(10)
    , map(data => {
      return "Reel No" + data;
    }))
  Source2 = interval(2000).pipe(take(8)
    , map(data => {
      return "Channel No" + data;
    }))

  Source3 = interval(1000).pipe(take(6)
    , map(data => {
      return "Video No" + data;
    }))

  SubscribeSource: string[] = [];
  subscribtionData = concat(this.Source1, this.Source2, this.Source3);

  ngOnInit() {
    this.subscribtionData.subscribe((data => {
      this.SubscribeSource.push(data);
    }))
  }
}
