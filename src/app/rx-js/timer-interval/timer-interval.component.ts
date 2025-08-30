import { NgForOf } from '@angular/common';
import { Component } from '@angular/core';
import { interval, Subscribable, Subscription } from 'rxjs';

@Component({
  selector: 'app-timer-interval',
  imports: [NgForOf],
  templateUrl: './timer-interval.component.html',
  styleUrl: './timer-interval.component.css'
})
export class TimerIntervalComponent {
  videoSubcription: Subscription | undefined;
  listVideo: any = [];
  ngOnInit(): void {
  }
  subscribeVideo(): void {
    const BoradCast = interval(1000);
    this.videoSubcription = BoradCast.subscribe((data) => {
      this.listVideo.push(data+1);
      console.log(data);
    })
  }

  unsubscribe():void{
            this.videoSubcription?.unsubscribe();
  }
  clearVideo():void{
this.listVideo = [];
  }
}
