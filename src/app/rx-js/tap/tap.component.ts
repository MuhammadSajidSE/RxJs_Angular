import { NgForOf } from '@angular/common';
import { Component } from '@angular/core';
import { interval, Subscription, tap } from 'rxjs';

@Component({
  selector: 'app-tap',
  imports: [NgForOf],
  templateUrl: './tap.component.html',
  styleUrl: './tap.component.css'
})
export class TapComponent {
  tabData:Number[]= [];
  tabSubscription:Subscription | undefined;
  tabObservable = interval(1000).pipe(
    tap(x=>this.tabData.push(x))
  );
  subscribeVideo():void{
    this.tabSubscription = this.tabObservable.subscribe((data)=>{
      console.log(data);
    })
  }
  unsubscribe():void{
    this.tabSubscription?.unsubscribe();
    this.tabData = [];
  }
}
