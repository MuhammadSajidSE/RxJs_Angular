import { NgForOf } from '@angular/common';
import { Component } from '@angular/core';
import { filter, interval, Subscription, take } from 'rxjs';

@Component({
  selector: 'app-take',
  imports: [NgForOf],
  templateUrl: './take.component.html',
  styleUrl: './take.component.css'
})
export class TakeComponent {
takeData:Number[]=[];
takeSubscription:Subscription | undefined;
takeObserval = interval(1000).pipe(
  filter(x=> x%2==0),
  take(5)
)
subscribeVideo():void{  
this.takeSubscription =   this.takeObserval.subscribe((data)=>{
    this.takeData.push(data);
  }
  )
}
unsubscribe():void{
  this.takeSubscription?.unsubscribe();
  this.takeData = [];
}
}
