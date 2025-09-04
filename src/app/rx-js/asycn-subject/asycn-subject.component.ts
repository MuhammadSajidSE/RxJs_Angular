import { NgClass, NgFor } from '@angular/common';
import { Component } from '@angular/core';
import { SubjectServiceService } from '../../service/subject-service.service';
import { __makeTemplateObject } from 'tslib';

@Component({
  selector: 'app-asycn-subject',
  imports: [NgFor, NgClass],
  templateUrl: './asycn-subject.component.html',
  styleUrl: './asycn-subject.component.css'
})
export class AsycnSubjectComponent {
  MyVideo: string[] = [];
  UserOneSubscribVideo: string[] = [];
  UserOneSubscribe: boolean = false;
  lastvideo:any;

  constructor(private subject: SubjectServiceService) {

  }

    ngOnInit() {
      this.subject.asyscVideoSubject.subscribe((data)=>{
        this.lastvideo = data;
      })
    }
  UploadVideo(title: string) {
    this.subject.asyscVideoSubject.next(title);
    console.log("Current video is ", title);
  }
  UserOnesubscribe() {
    this.subject.asyscVideoSubject.complete();
  }
}
