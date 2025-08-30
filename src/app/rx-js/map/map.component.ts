import { NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { filter, interval, map, of, Subscription } from 'rxjs';

@Component({
  selector: 'app-map',
  imports: [NgFor],
  templateUrl: './map.component.html',
  styleUrl: './map.component.css'
})
export class MapComponent {
  Mapnumber:number[]=[];
  MapSubscription = interval(1000).pipe(
    map(x => {
      return x * 3;
    }),
    filter(y=>{
      return y %2 ==0;
    })
  );
  private subscription: Subscription | undefined;
  MapSubscribe(): void {
    this.subscription = this.MapSubscription.subscribe((data) => {
      this.Mapnumber.push(data);
      console.log(data);
    })
  }
  MapUnsubscribe():void{
    this.subscription?.unsubscribe();
    this.Mapnumber = [];
  }
}
