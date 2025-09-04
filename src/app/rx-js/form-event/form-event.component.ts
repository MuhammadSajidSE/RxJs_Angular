import { CommonModule } from '@angular/common';
import { Component, ElementRef, ViewChild, viewChild } from '@angular/core';
import { NgModel } from '@angular/forms';
import { fromEvent } from 'rxjs';
import { SubjectServiceService } from '../../service/subject-service.service';

@Component({
  selector: 'app-form-event',
  imports: [CommonModule],
  templateUrl: './form-event.component.html',
  styleUrl: './form-event.component.css'
})
export class FormEventComponent {
  @ViewChild('addbtn') addbtn!: ElementRef;
  @ViewChild('firstVideoContainer') firstVideoContainer!: ElementRef;
  @ViewChild('secondVideoContainer') secondVideoContainer!: ElementRef;
private count = 0;
/**
 *
 */
constructor(private subjectservice:SubjectServiceService) {
  
}
  ngOnInit(): void {
    this.subjectservice.ButtonName.next("From Event")
    // console.log("form event triger")
    this.subjectservice.ButtonName.subscribe((data)=>{
      console.log(data);
    })
  }
  ngOnDestroy():void{
    this.subjectservice.SetButtonName("");

  }
  ngAfterViewInit(){
    fromEvent(this.addbtn.nativeElement, 'click').subscribe((data)=>{
      console.log(data);
      this.count++;
      this.AddVideo("video No"+this.count,this.firstVideoContainer.nativeElement);
      this.AddVideo("video No"+this.count,this.secondVideoContainer.nativeElement);

    })

  }

  AddVideo(data:any,element:any):void{
    let video = document.createElement('li');
    video.innerText = data;
    element.appendChild(video);
  }
}
