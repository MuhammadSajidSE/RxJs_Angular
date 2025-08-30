import { NgForOf } from '@angular/common';
import { Component } from '@angular/core';
import { from, of, Subscription } from 'rxjs';

@Component({
  selector: 'app-of-form',
  imports: [NgForOf],
  templateUrl: './of-form.component.html',
  styleUrl: './of-form.component.css'
})
export class OfFormComponent {
  fromsenddata: string[] = ["sajid", "javed", "baber", "khalid"];
  OfObservable = of("Sajid", "Urooj", "Javed", "Baber", "Khalid");
  fromObservable = from(this.fromsenddata);
  ofdata: string[] = [];
  fromdata:string[]= [];
  ofSubcription: Subscription | undefined;
  fromSubcription: Subscription | undefined;
  ofSubscribe(): void {
    this.ofSubcription = this.OfObservable.subscribe((data) => {
      this.ofdata.push(data);
      console.log(this.ofdata);
    });
  }
  ofUnsubscribe(): void {
    this.ofSubcription?.unsubscribe();
    console.log(this.ofdata);
    this.ofdata = [];
  }
  fromSubscribable(): void {
    this.fromSubcription =  this.fromObservable.subscribe((Data)=>{
      this.fromdata.push(Data);
      console.log(this.fromdata);
    })
  }
  fromUnsubscribe():void{
    this.fromSubcription?.unsubscribe();
    this.fromdata = [];
  }
}
