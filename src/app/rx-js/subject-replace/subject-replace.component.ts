import { NgClass, NgFor, NgForOf } from '@angular/common';
import { Component } from '@angular/core';
import { SubjectServiceService } from '../../service/subject-service.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-subject-replace',
  imports: [NgFor, NgClass],
  templateUrl: './subject-replace.component.html',
  styleUrl: './subject-replace.component.css'
})
export class SubjectReplaceComponent {
  MyVideo = ["Angular", "DotNet Core", "Rxjs"];
  constructor(private subject: SubjectServiceService) {
  }
  UserOneSubscribe: boolean = false;
  UserTwoSubscribe: boolean = false;
  UserOneSubscribVideo: string[] = [];
  UserTwoSubscribVideo: string[] = [];
  userOneSubscription: Subscription | undefined;
  userTwoSubscription: Subscription | undefined;


  ngOnInit() {
    this.subject.UploadedVideo.subscribe((data: string) => {
      this.MyVideo.push(data);
    })
  }
  UploadVideo(title: string): void {
    this.subject.UploadedVideo.next(title);
  }

  UserOnesubscribe(): void {
    if (this.UserOneSubscribe) {
      this.userOneSubscription?.unsubscribe();
      this.UserOneSubscribe = false;
    }
    else {
      this.UserOneSubscribe = true;
      this.userOneSubscription = this.subject.UploadedVideo.subscribe((data) => {
        this.UserOneSubscribVideo.push(data);
      })
    }
  }
  UserTwosubscribe(): void {
    if (this.UserTwoSubscribe) {
      this.userTwoSubscription?.unsubscribe();
      this.UserTwoSubscribe = false;
    }
    else {
      this.UserTwoSubscribe = true;
      this.userTwoSubscription = this.subject.UploadedVideo.subscribe((data) => {
        this.UserTwoSubscribVideo.push(data);
      })
    }
  }
}
