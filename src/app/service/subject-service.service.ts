import { Injectable } from '@angular/core';
import { AsyncSubject, Observable, ReplaySubject, Subject } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class SubjectServiceService {

  ButtonName = new Subject<string>();
  UploadedVideo = new ReplaySubject<string>(5);
  asyscVideoSubject = new AsyncSubject();
  SetButtonName(name:string):void{
    this.ButtonName.next(name);
  }
  GetButtonName():Observable<string>{
    return this.ButtonName.asObservable();
  }
  constructor() { }
}
