import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { interval, map, merge, take } from 'rxjs';

@Component({
  selector: 'app-merge',
  imports: [NgFor],
  templateUrl: './merge.component.html',
  styleUrl: './merge.component.css'
})
export class MergeComponent {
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
  subscribtionData = merge(this.Source1, this.Source2, this.Source3);

  ngOnInit() {
    this.subscribtionData.subscribe((data => {
      this.SubscribeSource.push(data);
    }))
  }
}
